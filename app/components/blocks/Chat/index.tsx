import React, { useCallback, useMemo } from 'react'
import { useMutation, useQuery, useSubscription } from '@apollo/client'

import concat from 'lodash/concat'

import chatCreateMessageMutation from 'graphql/mutations/chat/createMessage.graphql'
import chatMessagesQuery from 'graphql/queries/chat/messages.graphql'
import chatMessageCreatedSubscription from 'graphql/subscriptions/chat/messageCreated.graphql'

import { useApp } from 'services/app'

import ChatControls from 'components/blocks/ChatControls'
import { Column } from 'components/ui'

import { DateHeader } from './headers'
import { TextItem } from './items'
import { ItemSeparator, List } from './styles'
import { processMessages } from './utils'

type Props = {
  channelId?: string
}

function Chat({ channelId }: Props) {
  const { data } = useQuery(chatMessagesQuery, {
    variables: {
      channelId,
      first: 999,
    },
    skip: !channelId,
    fetchPolicy: 'network-only',
  })
  const [createMessage] = useMutation(chatCreateMessageMutation)
  useSubscription(chatMessageCreatedSubscription, {
    variables: { channelId },
    onSubscriptionData: ({ client, subscriptionData }) => {
      const newMessage = subscriptionData?.data?.messageCreated
      if (!newMessage) return

      const query = {
        query: chatMessagesQuery,
        variables: {
          channelId,
          first: 999,
        },
      }
      const readData = client.readQuery(query)
      if (readData) {
        client.writeQuery({
          ...query,
          data: {
            ...readData,
            messages: concat(readData.messages || [], newMessage),
          },
        })
      }
    },
  })

  const { viewer } = useApp()

  const sections = useMemo(() => processMessages(data?.messages), [data])

  const renderSectionHeader = useCallback(({ section }) => <DateHeader date={section.date} />, [])
  const renderItem = useCallback(
    ({ item }) => (
      <TextItem incoming={item.userId !== viewer?.id} message={item} showDate={item.showDate} />
    ),
    [viewer],
  )

  const handleSendText = useCallback(
    async (text) => {
      if (!text || !channelId) return

      const result = await createMessage({ variables: { channelId, content: text } })
      const message = result?.data?.createMessage
      console.log({ message })
    },
    [channelId, createMessage],
  )

  return (
    <Column stretch>
      <List
        ItemSeparatorComponent={ItemSeparator}
        pb={3}
        renderItem={renderItem}
        renderSectionHeader={renderSectionHeader}
        sections={sections}
      />
      <ChatControls onSendText={handleSendText} />
    </Column>
  )
}

Chat.defaultProps = {
  channelId: undefined,
}

export default Chat
