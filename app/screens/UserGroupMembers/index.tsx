import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { ApolloClient, useApolloClient, useMutation, useQuery } from '@apollo/client'
import { StackScreenProps } from '@react-navigation/stack'

import filter from 'lodash/filter'
import map from 'lodash/map'

import { plusIcon } from 'assets/images'

import createParticipantsMutation from 'graphql/mutations/chat/createParticipants.graphql'
import deleteParticipantsMutation from 'graphql/mutations/chat/deleteParticipants.graphql'
import setAdminAccessMutation from 'graphql/mutations/chat/setAdminAccess.graphql'
import channelQuery from 'graphql/queries/chat/channel.graphql'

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
    }
  }
  onSearch: () => void
}

const updateAdmin = (client: ApolloClient<any>, userId: string, admin: boolean, query: any) => {
  const data: any = client.readQuery(query)

  if (!data) {
    return
  }

  const participants = map(data.channel.participants, (participantItem: Api.ChatParticipant) =>
    participantItem.user.id === userId ? { ...participantItem, admin } : participantItem,
  )

  client.writeQuery({
    ...query,
    data: { channel: { ...data.channel, participants } },
  })
}

interface ChannelData {
  channel?: Api.ChatChannel
}

function UserGroupMembersScreen({ route, onSearch }: Props) {
  const [currentSection, setCurrentSection] = useState<Section>(Section.members)
  const s = useScopedI18n('screen.userGroupMembers')
  const client = useApolloClient()
  const channelId = route?.params?.channelId
  const user = route?.params?.user
  const contact = route?.params?.contact
  const { viewer } = useApp()

  const cQuery = useMemo(
    () => ({
      query: channelQuery,
      variables: { channelId }, // TODO: match query and operation variable names
    }),
    [channelId],
  )

  const { data, refetch } = useQuery<ChannelData>(cQuery.query, {
    variables: cQuery.variables,
    fetchPolicy: 'cache-and-network',
  })

  const [setAdminAccess] = useMutation(setAdminAccessMutation)
  const [createParticipants] = useMutation(createParticipantsMutation)
  const [deleteParticipants] = useMutation(deleteParticipantsMutation)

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

  const isViewerAdmin = Utils.Chat.isUserAdmin(data?.channel, (viewer as any) as Api.User)

  const handleAdd = useCallback(
    async (userId: string) => {
      try {
        await createParticipants({
          variables: { channelId, participants: [{ userId }] },
        })
        await refetch() // TODO: temp solution
      } catch (error) {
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
      } catch (error) {
        showError({
          title: t('common.toastMessage.error.title'),
          message: Utils.Error.formatMessage(error.message),
        })
      }
    },
    [channelId, deleteParticipants, refetch],
  )

  const handleParticipantAccessChange = useCallback(
    async (participant: Api.ChatParticipant, admin: boolean) => {
      try {
        const response = await setAdminAccess({
          variables: { admin, channelId, userId: participant.user.id },
        })

        if (response.data.setAdminAccess.ok) {
          updateAdmin(client, participant.user.id, admin, cQuery)
        }
      } catch (error) {
        showError({
          title: t('common.toastMessage.error.title'),
          message: Utils.Error.formatMessage(error.message),
        })
      }
    },
    [client, cQuery, channelId, setAdminAccess],
  )

  return (
    <Column stretch>
      <SectionControl
        items={sections}
        selectedValue={currentSection}
        onChange={(value) => setCurrentSection(value as Section)}
      />

      <ParticipantList
        creatorId={data?.channel?.creatorId}
        isViewerAdmin={isViewerAdmin}
        participants={
          filter(data?.channel?.participants, {
            admin: currentSection === Section.admins,
          }) || []
        }
        onParticipantAccessChange={handleParticipantAccessChange}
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

/* <ParticipantList
        creatorId={data?.channel?.creatorId}
        isViewerAdmin={isViewerAdmin}

        viewerId={viewer?.id}

        onRemove={handleRemove}
      /> */
