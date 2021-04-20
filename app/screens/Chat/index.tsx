import React from 'react'
import { StackScreenProps } from '@react-navigation/stack'

import { SafeAreaView } from 'services/safeArea'

import { Chat } from 'components/blocks'
import { Column } from 'components/ui'

type Props = StackScreenProps<Record<string, any | undefined>, string>

function ChatScreen({ route }: Props) {
  return (
    <Column stretch>
      <SafeAreaView bottom>
        <Chat channelId={route?.params?.channelId} />
      </SafeAreaView>
    </Column>
  )
}

ChatScreen.defaultProps = {
  onSelect: undefined,
}

export default ChatScreen
