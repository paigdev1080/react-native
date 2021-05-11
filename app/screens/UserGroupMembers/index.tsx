import React, { useCallback, useMemo, useState } from 'react'
import { ApolloClient, useApolloClient, useMutation, useQuery } from '@apollo/client'
import { StackScreenProps } from '@react-navigation/stack'

import filter from 'lodash/filter'
import map from 'lodash/map'
import some from 'lodash/some'

import { plusIcon } from 'assets/images'

import setAdminAccessMutation from 'graphql/mutations/chat/setAdminAccess.graphql'
import channelQuery from 'graphql/queries/chat/channel.graphql'

import { useApp } from 'services/app'
import t, { useScopedI18n } from 'services/i18n'
import { SafeAreaView } from 'services/safeArea'
import { showError } from 'services/toast'

import Utils from 'utils'

import { SectionControl } from 'components/blocks'
import { Column, GradientButton, Icon } from 'components/ui'

import ParticipantList from './ParticipantList'
import { FABContainer } from './styles'

enum Section {
  members = 1,
  admins,
}

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  route?: {
    params?: {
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

function UserGroupMembersScreen({ route, onSearch }: Props) {
  const [currentSection, setCurrentSection] = useState<Section>(Section.members)
  const s = useScopedI18n('screen.userGroupMembers')
  const client = useApolloClient()
  const channelId = route?.params?.channelId

  const { viewer } = useApp()

  const cQuery = useMemo(
    () => ({
      query: channelQuery,
      variables: { id: channelId },
    }),
    [channelId],
  )

  const { data } = useQuery(cQuery.query, {
    variables: cQuery.variables,
    fetchPolicy: 'cache-and-network',
  })

  const canSetAccess = some(
    data?.channel?.participants,
    (participantItem: Api.ChatParticipant) =>
      participantItem.user.id === viewer?.id && participantItem.admin,
  )

  const [setAdminAccess] = useMutation(setAdminAccessMutation)

  const sections = useMemo(
    () => [
      { value: Section.members, label: s('button.members') },
      { value: Section.admins, label: s('button.admins') },
    ],
    [s],
  )

  const handleChangeAccess = useCallback(
    async (userId: string, admin: boolean) => {
      try {
        const response = await setAdminAccess({ variables: { admin, channelId, userId } })

        if (response.data.setAdminAccess.ok) {
          updateAdmin(client, userId, admin, cQuery)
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
        canSetAccess={canSetAccess}
        creatorId={data?.channel?.creatorId}
        participants={
          filter(data?.channel?.participants, {
            admin: currentSection === Section.admins,
          }) || []
        }
        onChangeAccess={handleChangeAccess}
      />

      <FABContainer bottom={6} right={5}>
        <SafeAreaView bottom>
          <GradientButton
            icon={({ tintColor }) => <Icon glyph={plusIcon} size={17} tintColor={tintColor} />}
            onPress={onSearch}
          />
        </SafeAreaView>
      </FABContainer>
    </Column>
  )
}

export default UserGroupMembersScreen
