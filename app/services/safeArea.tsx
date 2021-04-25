import React, { useMemo } from 'react'
import { ViewStyle } from 'react-native'
import * as RNSafeArea from 'react-native-safe-area-context'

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

export function SafeAreaView({
  top,
  bottom,
  left,
  right,
  stretch,
  style,
  ...restProps
}: SafeAreaViewProps) {
  const edges = useMemo(
    () => compact([top && 'top', right && 'right', bottom && 'bottom', left && 'left']),
    [top, right, bottom, left],
  )

  return (
    <RNSafeArea.SafeAreaView
      {...restProps}
      edges={edges}
      style={{ ...safeAreaViewStretchStyle({ stretch }), ...style }}
    />
  )
}

SafeAreaView.defaultProps = {
  bottom: undefined,
  children: undefined,
  left: undefined,
  right: undefined,
  stretch: true,
  style: undefined,
  top: undefined,
}
