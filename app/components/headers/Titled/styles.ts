import { TouchableOpacityProps } from 'react-native'
import { TouchableOpacity } from 'react-native-gesture-handler'
import styled, { css } from 'styled-components/native'
import { margin, MarginProps, styleFn } from 'styled-system'

import { backArrowIcon } from 'assets/images'

import { getColor, ThemeProps } from 'services/theme'

import Utils from 'utils'

import { Icon, StatusBar as StatusBarUI, Text as TextUI } from 'components/ui'

type ContainerProps = {
  colorless: boolean
}

const containerColorlessCss: styleFn = ({ colorless }) =>
  colorless &&
  css`
    background-color: ${getColor('header.container.colorless.bg')};
  `

export const Container = styled.View<ContainerProps>`
  background-color: ${getColor('header.container.bg')};

  ${containerColorlessCss}
`

type ActionButtonProps = MarginProps & TouchableOpacityProps

export const ActionButton = styled(TouchableOpacity).attrs({
  hitSlop: Utils.Presentational.getHitSlop(12),
  activeOpacity: 0.7,
})<ActionButtonProps>`
  height: 100%;
  flex-direction: row;
  align-items: center;

  ${margin}
`

type ChevronIconProps = ThemeProps & {
  colorless: boolean
}

const chevronIconTintColor = (props: ChevronIconProps) => {
  let result = getColor('header.chevronIcon.tintColor')(props)
  if (props.colorless) result = getColor('header.chevronIcon.colorless.tintColor')(props)
  return result
}

export const ChevronIcon = styled(Icon).attrs((props: ChevronIconProps) => ({
  glyph: backArrowIcon,
  tintColor: chevronIconTintColor(props),
}))<ChevronIconProps>`
  width: 8px;
  height: 14px;
`

type TextProps = {
  colorless: boolean
}

const textColorlessCss: styleFn = ({ colorless }) =>
  colorless &&
  css`
    color: ${getColor('header.text.colorless.color')};
  `

export const Text = styled(TextUI)<TextProps>`
  color: ${getColor('header.text.color')};
  text-align: center;

  ${textColorlessCss}
`

type StatusBarProps = {
  colorless: boolean
}

const barStyleColor = (props: StatusBarProps) => {
  let result = getColor('header.statusBar.color')(props)
  if (props.colorless) result = getColor('header.statusBar.colorless.color')(props)
  return result
}

export const StatusBar = styled(StatusBarUI).attrs((props: StatusBarProps) => ({
  barStyle: barStyleColor(props),
}))<StatusBarProps>``
