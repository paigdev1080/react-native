import React, { useCallback } from 'react'
import { StackScreenProps } from '@react-navigation/stack'

import { Button, ScreenShadowContainer } from 'components/ui'

import { Footer } from './styles'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onConversationCreate: () => void
  onConversationSelect: (channelId: string) => void
}

function ChatScreen({ onConversationSelect, onConversationCreate }: Props) {
  return (
    <ScreenShadowContainer>
      <Footer p={5}>
        <Button title="Create conversation" onPress={onConversationCreate} />
      </Footer>
    </ScreenShadowContainer>
  )
}

export default ChatScreen

// import { SafeAreaView } from 'services/safeArea'

// import { Chat } from 'components/blocks'
// import { Column } from 'components/ui'

// type Props = StackScreenProps<Record<string, any | undefined>, string>

// function ChatScreen({ route }: Props) {
//   return (
//     <Column stretch>
//       <SafeAreaView bottom>
//         <Chat channelId={route?.params?.channelId} />
//       </SafeAreaView>
//     </Column>
//   )
// }

// ChatScreen.defaultProps = {
//   onSelect: undefined,
// }

// export default ChatScreen
