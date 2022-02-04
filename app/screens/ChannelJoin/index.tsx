import React from 'react'
import { StackScreenProps } from '@react-navigation/stack'

import { Column, Text } from 'components/ui'

type Props = StackScreenProps<Record<string, any | undefined>, string>

function ChannelJoinScreen({ navigation, route }: Props) {
  console.log({ route })

  return (
    <Column alignCenter justifyCenter stretch>
      <Text>Join channel</Text>
    </Column>
  )
}

export default ChannelJoinScreen
