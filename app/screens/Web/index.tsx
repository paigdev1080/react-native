import React, { useMemo } from 'react'
import { StackScreenProps } from '@react-navigation/stack'
import { WebView } from 'react-native-webview'

import Utils from 'utils'

import { Column } from 'components/ui'

type Props = StackScreenProps<Record<string, any | undefined>, string>

function WebScreen({ route }: Props) {
  const source = useMemo(
    () => (route?.params?.uri ? { uri: Utils.String.fixUrl(route?.params?.uri) ?? '' } : undefined),
    [route],
  )

  return (
    <Column stretch>
      <WebView source={source} />
    </Column>
  )
}

export default WebScreen
