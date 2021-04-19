import React from 'react'
import { StackScreenProps } from '@react-navigation/stack'

import { ChatList } from 'components/blocks'
import { ScreenShadowContainer } from 'components/ui'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onSelect?: (user) => void
}

function ChatsScreen({ onSelect }: Props) {
  return (
    <ScreenShadowContainer>
      <ChatList py={3} onSelect={onSelect} />
    </ScreenShadowContainer>
  )
}

ChatsScreen.defaultProps = {
  onSelect: undefined,
}

export default ChatsScreen
