import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { ApolloClient, NetworkStatus, useApolloClient, useMutation, useQuery } from '@apollo/client'
import { StackScreenProps } from '@react-navigation/stack'

import concat from 'lodash/concat'
import merge from 'lodash/merge'
import reject from 'lodash/reject'

import { plusIcon } from 'assets/images'

import createParticipantsMutation from 'graphql/mutations/chat/createParticipants.graphql'
import deleteParticipantsMutation from 'graphql/mutations/chat/deleteParticipants.graphql'
import expelUsersMutation from 'graphql/mutations/chat/expelUsers.graphql'
import setAdminAccessMutation from 'graphql/mutations/chat/setAdminAccess.graphql'
import channelQuery from 'graphql/queries/chat/channel.graphql'
import expelledUsersQuery from 'graphql/queries/chat/expelledUsers.graphql'
import participantsQuery from 'graphql/queries/chat/participants.graphql'

import { ChatParticipantRole } from 'constants/enums'

import { useApp } from 'services/app'
import t, { useScopedI18n } from 'services/i18n'
import { SafeAreaView } from 'services/safeArea'
import { showError } from 'services/toast'

import Utils from 'utils'

import { ParticipantList, SectionControl } from 'components/blocks'
import { Column, GradientButton, Icon } from 'components/ui'

import { FABContainer } from './styles'

enum Section {
  members = 1,
  admins,
}

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  route: {
    params?: {
      user?: Api.User
      channelId?: string
      showAdmins?: boolean
    }
  }
  onSearch?: () => void
}

const updateAdmin = (client: ApolloClient<any>, userId: string, query: any) => {
  const data: any = client.readQuery(query)

  if (!data) {
    return
  }

  const rows = reject(
    data.participants.rows,
    (participantItem: Api.ChatParticipant) => participantItem.user.id === userId,
  )

  client.writeQuery({ ...query, data: { participants: { ...data.participants, rows } } })
}

interface ChannelData {
  channel?: Api.ChatChannel
}

type ParticipantsData = {
  participants?: Api.Cursored<Api.ChatParticipant>
}

function UserGroupMembersScreen({ route, onSearch }: Props) {
  const s = useScopedI18n('screen.userGroupMembers')
  const client = useApolloClient()
  const channelId = route?.params?.channelId
  const user = route?.params?.user
  const contact = route?.params?.contact
  const showAdmins = route?.params?.showAdmins
  const [currentSection, setCurrentSection] = useState<Section>(
    showAdmins ? Section.admins : Section.members,
  )
  const { viewer } = useApp()

  const participantsQueryFields = useMemo(
    () => ({
      query: participantsQuery,
      variables: {
        channelId,
        limit: 15,
        role:
          currentSection === Section.admins
            ? ChatParticipantRole.Admin
            : ChatParticipantRole.Member,
      },
    }),
    [channelId, currentSection],
  )

  const { data, refetch, networkStatus, fetchMore } = useQuery<ParticipantsData>(
    participantsQueryFields.query,
    {
      variables: participantsQueryFields.variables,
      notifyOnNetworkStatusChange: true,
      fetchPolicy: 'cache-and-network',
    },
  )

  const { data: channelData } = useQuery<ChannelData>(channelQuery, {
    variables: { channelId },
    fetchPolicy: 'cache-and-network',
  })

  const [setAdminAccess] = useMutation(setAdminAccessMutation)
  const [createParticipants] = useMutation(createParticipantsMutation)
  const [deleteParticipants] = useMutation(deleteParticipantsMutation)
  const [expelUsers] = useMutation(expelUsersMutation, {
    refetchQueries: [{ query: expelledUsersQuery, variables: { channelId, limit: 1 } }],
  })

  const loadingMore = networkStatus === NetworkStatus.fetchMore
  const hasMore = !!data?.participants?.cursor?.next

  useEffect(() => {
    if (user) handleAdd(user.id)
  }, [user]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (contact) handleAdd(contact.user.id)
  }, [contact]) // eslint-disable-line react-hooks/exhaustive-deps

  const sections = useMemo(
    () => [
      { value: Section.members, label: s('button.members') },
      { value: Section.admins, label: s('button.admins') },
    ],
    [s],
  )

  const isViewerAdmin = Utils.Chat.isUserAdmin(channelData?.channel, viewer as any as Api.User)

  const handleAdd = useCallback(
    async (userId: string) => {
      try {
        await createParticipants({
          variables: { channelId, participants: [{ userId }] },
        })
        await refetch() // TODO: temp solution
      } catch (error: any) {
        showError({
          title: t('common.toastMessage.error.title'),
          message: Utils.Error.formatMessage(error.message),
        })
      }
    },
    [channelId, createParticipants, refetch],
  )

  const handleParticipantRemove = useCallback(
    async (participant: Api.ChatParticipant) => {
      try {
        await deleteParticipants({
          variables: { channelId, userIds: [participant.user.id] },
        })
        await refetch() // TODO: temp solution
      } catch (error: any) {
        showError({
          title: t('common.toastMessage.error.title'),
          message: Utils.Error.formatMessage(error.message),
        })
      }
    },
    [channelId, deleteParticipants, refetch],
  )

  const handleParticipantExpel = useCallback(
    async (participant: Api.ChatParticipant) => {
      try {
        await expelUsers({
          variables: { channelId, userIds: [participant.user.id] },
        })
        await refetch()
      } catch (error: any) {
        showError({
          title: t('common.toastMessage.error.title'),
          message: Utils.Error.formatMessage(error.message),
        })
      }
    },
    [channelId, expelUsers, refetch],
  )

  const handleParticipantAccessChange = useCallback(
    async (participant: Api.ChatParticipant, admin: boolean) => {
      try {
        const response = await setAdminAccess({
          variables: { admin, channelId, userId: participant.user.id },
        })

        if (response.data.setAdminAccess.ok) {
          updateAdmin(client, participant.user.id, participantsQueryFields)
        }
      } catch (error: any) {
        showError({
          title: t('common.toastMessage.error.title'),
          message: Utils.Error.formatMessage(error.message),
        })
      }
    },
    [client, participantsQueryFields, channelId, setAdminAccess],
  )

  const handleLoadMore = useCallback(() => {
    const cursor = data?.participants?.cursor

    if (!hasMore || loadingMore || !cursor) {
      return
    }

    fetchMore({
      variables: {
        cursor: cursor.next,
      },
      // TODO: replace with "typePolicies"
      updateQuery: (prev: any, { fetchMoreResult }: any) => {
        const { rows, cursor: nextCursor } = fetchMoreResult?.participants ?? {}

        return merge({}, prev, {
          participants: {
            cursor: nextCursor,
            rows: concat(prev.participants.rows, rows ?? []),
          },
        })
      },
    })
  }, [data, loadingMore, hasMore, fetchMore])

  return (
    <Column stretch>
      <SectionControl
        items={sections}
        selectedValue={currentSection}
        onChange={(value) => setCurrentSection(value as Section)}
      />

      <ParticipantList
        creatorId={channelData?.channel?.creatorId}
        hasMore={hasMore}
        isViewerAdmin={isViewerAdmin}
        loadingMore={loadingMore}
        participants={data?.participants?.rows}
        onLoadMore={handleLoadMore}
        onParticipantAccessChange={handleParticipantAccessChange}
        onParticipantExpel={handleParticipantExpel}
        onParticipantRemove={handleParticipantRemove}
      />

      {isViewerAdmin && (
        <FABContainer bottom={6} right={5}>
          <SafeAreaView bottom>
            <GradientButton
              icon={({ tintColor }) => <Icon glyph={plusIcon} size={17} tintColor={tintColor} />}
              onPress={onSearch}
            />
          </SafeAreaView>
        </FABContainer>
      )}
    </Column>
  )
}

export default UserGroupMembersScreen
