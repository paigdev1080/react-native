import React from 'react'
import { View, ViewStyle } from 'react-native'
import * as RNSafeArea from 'react-native-safe-area-context'

import assign from 'lodash/assign'
import compact from 'lodash/compact'

export const { initialWindowMetrics, useSafeAreaInsets } = RNSafeArea

export function SafeAreaProvider(props) {
  return <RNSafeArea.SafeAreaProvider {...props} />
}

type SafeAreaViewProps = {
  children?: JSX.Element | JSX.Element[]
  bottom?: boolean
  left?: boolean
  right?: boolean
  stretch?: boolean
  style?: ViewStyle
  top?: boolean
}

const safeAreaViewStretchStyle = ({ stretch }) =>
  stretch && {
    flexGrow: 1,
    flexShrink: 0,
  }

// INFO: More details why we made our own SafeAreaView
// https://github.com/th3rdwave/react-native-safe-area-context/issues/114#issuecomment-663928390
export function SafeAreaView({
  top,
  bottom,
  left,
  right,
  stretch = true,
  style,
  ...restProps
}: SafeAreaViewProps) {
  const insets = RNSafeArea.useSafeAreaInsets()
  const insetStyle: Record<string, any> = assign(
    {},
    top && { paddingTop: insets.top },
    bottom && { paddingBottom: insets.bottom },
    left && { paddingLeft: insets.left },
    right && { paddingRight: insets.right },
  )

  return (
    <View
      {...restProps}
      style={{ ...safeAreaViewStretchStyle({ stretch }), ...style, ...insetStyle }}
    />
  )
}
