import FastImage from 'react-native-fast-image'
import styled from 'styled-components/native'
import {
  color,
  ColorProps,
  height,
  layout,
  LayoutProps,
  RequiredTheme,
  ResponsiveValue,
  space,
  SpaceProps,
  system,
  Theme,
  ThemeValue,
  width,
} from 'styled-system'

import { styles, TintColorProps } from 'services/theme'

interface BorderRadiusProps<
  ThemeType extends Theme = RequiredTheme,
  TVal = ThemeValue<'space', ThemeType>,
> {
  borderBottom?: boolean
  borderTop?: boolean
  borderRadius?: ResponsiveValue<TVal, ThemeType> | undefined
  borderTopRadius?: ResponsiveValue<TVal, ThemeType> | undefined
  borderBottomRadius?: ResponsiveValue<TVal, ThemeType> | undefined
}

export type ContainerProps = BorderRadiusProps &
  ColorProps &
  LayoutProps &
  TintColorProps &
  SpaceProps

const borderRadius = system({
  borderRadius: { property: 'borderRadius', scale: 'space' },
  borderTopRadius: { properties: ['borderTopLeftRadius', 'borderTopRightRadius'], scale: 'space' },
  borderBottomRadius: {
    properties: ['borderBottomLeftRadius', 'borderBottomRightRadius'],
    scale: 'space',
  },
})

export const Container = styled(FastImage).attrs((props: ContainerProps) => ({
  ...styles.tintColor(props),
}))<ContainerProps>`
  ${borderRadius}
  ${color}
  ${layout}
  ${space}
  ${width}
  ${height}
  ${styles.tintColor}
`
