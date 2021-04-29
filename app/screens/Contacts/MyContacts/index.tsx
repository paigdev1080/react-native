import React, { useCallback, useMemo } from 'react'
import { useQuery } from '@apollo/client'

import concat from 'lodash/concat'
import orderBy from 'lodash/orderBy'
import reject from 'lodash/reject'

import contactsQuery from 'graphql/queries/contacts.graphql'
import invitesQuery from 'graphql/queries/invites.graphql'

import Shared from 'services/shared'

import Utils from 'utils'

import { Button, Column } from 'components/ui'

import List from './List'
import { Footer } from './styles'

const getInvitesQuery = () => ({
  query: invitesQuery,
  variables: {
    limit: 100,
    sort: {
      column: 'createdAt',
      order: 'desc',
    },
  },
})

const getContactsQuery = () => ({
  query: contactsQuery,
  variables: {
    limit: 10,
    sort: {
      column: 'login',
      order: 'asc',
    },
  },
})

const addContact = (invite: Api.Invite, query: any) => {
  const client = Shared.getClient()
  const data = client.readQuery(query)

  if (!data) {
    return
  }

  const contact: Api.Contact = {
    __typename: 'Contact',
    id: Utils.String.uuidv4(),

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
  onOpenConversation: (channel: Api.ChatChannel) => void
}

function MyContacts({ onOpenConversation }: Props) {
  const iQuery = useMemo(() => getInvitesQuery(), [])
  const cQuery = useMemo(() => getContactsQuery(), [])

  const { data: cData } = useQuery(cQuery.query, {
    variables: cQuery.variables,
    fetchPolicy: 'cache-and-network',
  })

  const { data: iData } = useQuery(iQuery.query, {
    variables: iQuery.variables,
    fetchPolicy: 'cache-and-network',
  })

  const handleInviteAccept = useCallback(
    (invite: Api.Invite) => {
      removeInvite(invite, iQuery)
      addContact(invite, cQuery)
    },
    [iQuery, cQuery],
  )

  const handleInviteReject = useCallback(
    (invite: Api.Invite) => {
      removeInvite(invite, iQuery)
    },
    [iQuery],
  )

  return (
    <Column stretch>
      <List
        contacts={cData?.contacts?.rows || []}
        invites={iData?.invites?.rows || []}
        onInviteAccept={handleInviteAccept}
        onInviteReject={handleInviteReject}
        onOpenConversation={onOpenConversation}
      />

      <Footer p={5}>
        <Button title="Invite friend" />
      </Footer>
    </Column>
  )
}

export default MyContacts
