import React, { useCallback } from 'react'
import { useMutation } from '@apollo/client'
import { StackScreenProps } from '@react-navigation/stack'

import map from 'lodash/map'

import createChannelMutation from 'graphql/mutations/chat/createChannel.graphql'

import { ChatChannelKind } from 'constants/values'

import t, { useScopedI18n } from 'services/i18n'
import { showError } from 'services/toast'

import Utils from 'utils'

import { SelectableContactList, SeparationTextLine } from 'components/blocks'
import { Column } from 'components/ui'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  route: {
    params?: {
      members?: Api.Contact[]
    }
  }
  onOpenConversation: (channel?: Api.ChatChannel) => void
}

function CreateGroupScreen({ onOpenConversation, route }: Props) {
  const s = useScopedI18n('screen.createConversation')
  const kind = ChatChannelKind.Group
  const members = route.params?.members

  const [createChannel] = useMutation(createChannelMutation, {
    onCompleted: (result) => {
      onOpenConversation(result.createChannel)
    },
  })

  const openConversation = useCallback(
    async (usersIds) => {
      try {
        await createChannel({
          variables: {
            kind,
            name: null,
            participants: map(usersIds, (userId) => ({ userId })),
          },
        })
      } catch (error) {
        showError({
          title: t('common.toastMessage.error.title'),
          message: Utils.Error.formatMessage(error.message),
        })
      }
    },
    [kind, createChannel],
  )

  const handleCreate = useCallback(() => {
    openConversation(route.params?.members)
  }, [route.params?.members, openConversation])

  const membersLabel =
    members?.length === 1 ? `${members?.length} member` : `${members?.length} members`

  return (
    <Column stretch>
      <SeparationTextLine text={membersLabel} />
      <SelectableContactList contacts={members || []} selectable={false} />
    </Column>
  )
}

export default CreateGroupScreen
