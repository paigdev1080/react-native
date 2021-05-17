import FastImage from 'react-native-fast-image'
import styled from 'styled-components/native'
import {
  border,
  BorderProps,
  color,
  ColorProps,
  height,
  layout,
  LayoutProps,
  space,
  SpaceProps,
  width,
} from 'styled-system'

import { styles, TintColorProps } from 'services/theme'

export type ContainerProps = BorderProps &
  ColorProps &
  LayoutProps &
  TintColorProps &
  SpaceProps & {
    // WTF?!?!
    bold?: boolean
    light?: boolean
    secondary?: boolean
    // --
  }

export const Container = styled(FastImage).attrs((props: ContainerProps) => ({
  ...styles.tintColor(props),
}))<ContainerProps>`
  ${border}
  ${color}
  ${layout}
  ${space}
  ${width}
  ${height}
  ${styles.tintColor}
`
