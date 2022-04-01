import React, { useCallback, useMemo, useState } from 'react'
import { useMutation, useQuery } from '@apollo/client'
import { StackScreenProps } from '@react-navigation/stack'

import chatCreateParticipantsMutation from 'graphql/mutations/chat/createParticipants.graphql'
import chatDeleteExpelledUsersMutation from 'graphql/mutations/chat/deleteExpelledUsers.graphql'
import chatExpelledUsersQuery from 'graphql/queries/chat/expelledUsers.graphql'

import t from 'services/i18n'
import { showError } from 'services/toast'

import Utils from 'utils'

import { ChannelMemberListItem } from 'components/blocks/ListItems'
import { ActionSheet } from 'components/new/ui'
import { Column, FlatList, Row } from 'components/ui'

type Props = StackScreenProps<Record<string, any | undefined>, string>

enum Action {
  Return = 1,
}

function ChannelExpelledUsersScreen({ route }: Props) {
  const channelId = route.params?.channelId
  const [currentUser, setCurrentUser] = useState<Api.ChatUser | undefined>(undefined)

  const { data, refetch } = useQuery(chatExpelledUsersQuery, {
    variables: { channelId },
    skip: !channelId,
    fetchPolicy: 'cache-and-network',
  })
  const [createParticipants] = useMutation(chatCreateParticipantsMutation)
  const [deleteExpelledUsers] = useMutation(chatDeleteExpelledUsersMutation, {
    refetchQueries: [{ query: chatExpelledUsersQuery, variables: { channelId, limit: 1 } }],
  })

  const actionSheetOptions = useMemo(() => [{ id: Action.Return, title: 'Return to group' }], [])

  const renderItem = useCallback(
    ({ item }) => (
      <ChannelMemberListItem
        user={item.user}
        selectionDisabled
        onActions={() => {
          setCurrentUser(item.user)
        }}
      />
    ),
    [],
  )
  const renderItemSeparator = useCallback(() => <Row height="2px" />, [])

  const returnUser = useCallback(async () => {
    if (!channelId || !currentUser) return

    try {
      await deleteExpelledUsers({
        variables: {
          channelId,
          userIds: [currentUser.id],
        },
      })
      await createParticipants({
        variables: { channelId, participants: [{ userId: currentUser.id }] },
      })
      await refetch()
    } catch (error: any) {
      showError({
        title: t('common.toastMessage.error.title'),
        message: Utils.Error.formatMessage(error.message),
      })
    }
  }, [channelId, currentUser, createParticipants, deleteExpelledUsers, refetch])

  const handleActionSheetClose = useCallback(
    async (option) => {
      switch (option) {
        case Action.Return:
          returnUser().then()
          break
        default:
          break
      }
      setCurrentUser(undefined)
    },
    [returnUser],
  )

  return (
    <Column stretch>
      <FlatList
        ItemSeparatorComponent={renderItemSeparator}
        data={data?.expelledUsers?.rows}
        renderItem={renderItem}
      />
      <ActionSheet
        options={actionSheetOptions}
        visible={!!currentUser}
        onClose={handleActionSheetClose}
      />
    </Column>
  )
}

export default ChannelExpelledUsersScreen
