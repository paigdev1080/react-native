import React from 'react'
import { StackScreenProps } from '@react-navigation/stack'
import { WebView } from 'react-native-webview'

import { Column } from 'components/ui'

type Props = StackScreenProps<Record<string, any | undefined>, string>

function WebScreen({ route }: Props) {
  return (
    <Column stretch>
      <WebView source={{ uri: route?.params?.uri }} />
    </Column>
  )
}

export default WebScreen
