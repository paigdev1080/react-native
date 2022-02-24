import React, { useCallback, useMemo, useState } from 'react'
import { useMutation, useQuery } from '@apollo/client'

import concat from 'lodash/concat'
import isEmpty from 'lodash/isEmpty'
import orderBy from 'lodash/orderBy'
import reject from 'lodash/reject'

import acceptInviteMutation from 'graphql/mutations/acceptInvite.graphql'
import createChannelMutation from 'graphql/mutations/chat/createChannel.graphql'
import declineInviteMutation from 'graphql/mutations/declineInvite.graphql'
import contactsQuery from 'graphql/queries/contacts.graphql'
import invitesQuery from 'graphql/queries/invites.graphql'

import { ChatChannelKind } from 'constants/values'

import t, { useScopedI18n } from 'services/i18n'
import Shared from 'services/shared'
import { showError } from 'services/toast'

import Utils from 'utils'

import { ContactInviteList, SectionalContactList, SectionItem } from 'components/blocks'
import { RefreshControl } from 'components/ui'

const iQuery = {
  query: invitesQuery,
  variables: {
    limit: 100,
    sort: {
      column: 'createdAt',
      order: 'desc',
    },
  },
}

const cQuery = {
  query: contactsQuery,
  variables: {
    limit: 10,
    sort: {
      column: 'login',
      order: 'asc',
    },
  },
}

const addContact = (invite: Api.Invite, query: any) => {
  const client = Shared.getClient()
  const data = client.readQuery(query)

  if (!data) {
    return
  }

  const contact: Api.Contact = {
    __typename: 'Contact',
    id: Utils.String.uuidv4(),
    blockedAt: null,
    nickname: null,

    user: {
      __typename: 'User',
      id: invite.invitedBy.id,
      login: invite.invitedBy.login,

      profile: {
        userId: invite.invitedBy.profile.userId,
        nickname: null,
        statusMessage: invite.invitedBy.profile.statusMessage,
      },
    },
  }

  const rows = orderBy(concat(contact, data.contacts.rows), 'user.login', 'asc')
  client.writeQuery({ ...query, data: { contacts: { ...data.contacts, rows } } })
}

const removeInvite = (invite: Api.Invite, query: any) => {
  const client = Shared.getClient()
  const data = client.readQuery(query)

  if (!data) {
    return
  }

  const rows = reject(data.invites?.rows, { id: invite.id })
  client.writeQuery({ ...query, data: { invites: { ...data.invites, rows } } })
}

type Props = {
  onContactPress: (contact: Api.Contact) => void
  onOpenConversation: (channel: Api.ChatChannel) => void
}

function MyContacts({ onContactPress, onOpenConversation }: Props) {
  const s = useScopedI18n('screen.contacts')
  const [refreshing, setRefreshing] = useState(false)

  const { data: cData, refetch: refetchContacts } = useQuery(cQuery.query, {
    variables: cQuery.variables,
    fetchPolicy: 'network-only',
  })

  const { data: iData, refetch: refetchInvites } = useQuery(iQuery.query, {
    variables: iQuery.variables,
    fetchPolicy: 'network-only',
  })

  const [createChannel] = useMutation(createChannelMutation, {
    onCompleted: (data) => {
      onOpenConversation(data.createChannel)
    },
  })

  const [acceptInvite] = useMutation(acceptInviteMutation)
  const [declineInvite] = useMutation(declineInviteMutation)

  const handleRefresh = useCallback(async () => {
    setRefreshing(true)
    await Promise.all([refetchContacts(), refetchInvites()])
    setRefreshing(false)
  }, [refetchContacts, refetchInvites])

  const handleInviteAccepted = useCallback(
    async (invite: Api.Invite) => {
      removeInvite(invite, iQuery)
      addContact(invite, cQuery)

      try {
        await createChannel({
          variables: {
            kind: ChatChannelKind.Direct,
            name: null,
            participants: [{ userId: invite.invitedBy.id }],
          },
        })
      } catch (error: any) {
        showError({
          title: t('common.toastMessage.error.title'),
          message: Utils.Error.formatMessage(error.message),
        })
      }
    },
    [createChannel],
  )

  const handleInviteAccept = useCallback(
    async (invite: Api.Invite) => {
      try {
        const { data } = await acceptInvite({
          variables: { inviteToken: invite.inviteToken },
        })

        if (data.acceptInvite.ok) {
          handleInviteAccepted(invite)
        }
      } catch (error: any) {
        showError({
          title: t('common.toastMessage.error.title'),
          message: Utils.Error.formatMessage(error.message),
        })
      }
    },
    [acceptInvite, handleInviteAccepted],
  )

  const handleInviteDeclined = useCallback((invite: Api.Invite) => {
    removeInvite(invite, iQuery)
  }, [])

  const handleInviteDecline = useCallback(
    async (invite: Api.Invite) => {
      try {
        const { data } = await declineInvite({
          variables: { inviteToken: invite.inviteToken },
        })

        if (data.declineInvite.ok) {
          handleInviteDeclined(invite)
        }
      } catch (error: any) {
        showError({
          title: t('common.toastMessage.error.title'),
          message: Utils.Error.formatMessage(error.message),
        })
      }
    },
    [declineInvite, handleInviteDeclined],
  )

  const listHeader = useMemo(() => {
    if (isEmpty(iData?.invites?.rows)) {
      return null
    }

    return (
      <ContactInviteList
        ListFooterComponent={<SectionItem px={5} title={s('phrase.contacts')} />}
        ListHeaderComponent={<SectionItem px={5} title={s('phrase.invitations')} />}
        invites={iData?.invites?.rows}
        scrollEnabled={false}
        onInviteAccept={handleInviteAccept}
        onInviteDecline={handleInviteDecline}
      />
    )
  }, [iData?.invites?.rows, s, handleInviteAccept, handleInviteDecline])

  return (
    <SectionalContactList
      ListHeaderComponent={listHeader}
      contacts={cData?.contacts?.rows}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />}
      onContactPress={onContactPress}
    />
  )
}

export default MyContacts
