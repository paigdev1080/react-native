import { DefaultTheme } from 'styled-components'
import { ResponsiveValue, Theme, ThemeValue } from 'styled-system'

export interface TintColorProps<
  ThemeType extends Theme = DefaultTheme,
  TVal = ThemeValue<'colors', ThemeType>
> {
  tintColor?: ResponsiveValue<TVal, ThemeType>
}

export interface FontFamilyProps {
  bold?: boolean
  light?: boolean
  secondary?: boolean
  fontFamily?: string
}
