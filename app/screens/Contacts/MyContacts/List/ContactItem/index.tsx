import React, { useCallback } from 'react'
import { useMutation } from '@apollo/client'

import createChannelMutation from 'graphql/mutations/chat/createChannel.graphql'

import { ChatChannelKind } from 'constants/values'

import t from 'services/i18n'
import { showError } from 'services/toast'

import Utils from 'utils'

import { Button, Text } from 'components/ui'

import { Avatar, Container, Details } from './styles'

type Props = {
  contact: Api.Contact
  onOpenConversation: (channel: Api.ChatChannel) => void
}

function ContactItem({ contact, onOpenConversation }: Props) {
  const [createChannel] = useMutation(createChannelMutation, {
    onCompleted: (data) => {
      onOpenConversation(data.createChannel)
    },
  })

  const hasStatus = !!contact.user.profile.statusMessage

  const handleOpenContact = useCallback(async () => {
    try {
      await createChannel({
        variables: {
          name: null,
          participants: [{ userId: contact.user.id }],
          kind: ChatChannelKind.Direct,
        },
      })
    } catch (error) {
      showError({
        title: t('common.toastMessage.error.title'),
        message: Utils.Error.formatMessage(error.message),
      })
    }
  }, [contact, createChannel])

  return (
    <Container px={5}>
      <Avatar />

      <Details hasStatus={hasStatus} ml={4}>
        <Text fontSize={2} numberOfLines={1} bold>
          {contact.user.login}
        </Text>

        {hasStatus && (
          <Text color="textDescription" numberOfLines={1}>
            {contact.user.profile.statusMessage}
          </Text>
        )}
      </Details>

      <Button title="Chat" onPress={handleOpenContact} />
    </Container>
  )
}

export default ContactItem
