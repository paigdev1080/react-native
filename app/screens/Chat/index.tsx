import React from 'react'
import { useQuery } from '@apollo/client'
import { StackScreenProps } from '@react-navigation/stack'

import { plusIcon } from 'assets/images'

import channelsQuery from 'graphql/queries/chat/channels.graphql'

import { ConversationList } from 'components/blocks'
import { Column, GradientButton, Icon } from 'components/ui'

import { FABContainer } from './styles'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onCreateConversation: () => void
  onOpenConversation: (channel: Api.ChatChannel) => void
}

function ChatScreen({ onCreateConversation, onOpenConversation }: Props) {
  const { data } = useQuery(channelsQuery, {
    fetchPolicy: 'cache-and-network',
  })

  return (
    <Column stretch>
      <ConversationList channels={data?.channels || []} onOpenConversation={onOpenConversation} />

      <FABContainer mb={6} mr={5}>
        <GradientButton
          icon={({ tintColor }) => <Icon glyph={plusIcon} size={17} tintColor={tintColor} />}
          onPress={onCreateConversation}
        />
      </FABContainer>
    </Column>
  )
}

export default ChatScreen
