import { themeGet } from '@styled-system/theme-get'
import { TouchableWithoutFeedback } from 'react-native-gesture-handler'
import styled, { css } from 'styled-components/native'
import { fontSize, margin, MarginProps, styleFn } from 'styled-system'

import { mapToTheme, ThemeProps } from 'services/theme'

const containerCenterCss: styleFn = ({ center }) =>
  center &&
  css`
    justify-content: center;
  `

const containerStretchStyle: styleFn = ({ stretch }) =>
  stretch && {
    flex: 1,
  }

export type ContainerProps = MarginProps

export const Container = styled(TouchableWithoutFeedback).attrs((props) => ({
  containerStyle: {
    ...containerStretchStyle(props),
    ...margin(props),
  },
}))<ContainerProps>`
  flex-direction: row;
  align-items: center;

  ${containerCenterCss}
`

const titlePressedCss: styleFn = ({ pressed }) =>
  pressed &&
  css`
    color: ${mapToTheme('components.link.pressed.title.color')};
  `

const titleDisabledCss: styleFn = ({ disabled }) =>
  disabled &&
  css`
    color: ${mapToTheme('components.link.disabled.title.color')};
  `

const titleCenterCss: styleFn = ({ center }) =>
  center &&
  css`
    text-align: center;
  `

const titleMediumCss: styleFn = ({ medium }) =>
  medium &&
  css`
    font-weight: ${themeGet('fontWeights.1')};
  `

const titleSemiBoldCss: styleFn = ({ semiBold }) =>
  semiBold &&
  css`
    font-weight: ${themeGet('fontWeights.1')};
  `

type TitleProps = ThemeProps & {
  center?: boolean
  disabled: boolean
  medium?: boolean
  pressed: boolean
  semiBold?: boolean
}

export const Title = styled.Text<TitleProps>`
  color: ${mapToTheme('components.link.title.color')};
  font-size: ${mapToTheme('components.link.title.fontSize')};
  line-height: ${mapToTheme('components.link.title.lineHeight')};
  flex-shrink: 1;

  ${titleCenterCss}
  ${titlePressedCss}
  ${titleDisabledCss}
  ${titleMediumCss}
  ${titleSemiBoldCss}
  ${fontSize}
  ${margin}
`

type IconTintProps = ThemeProps & {
  pressed: boolean
  disabled?: boolean
}

export const iconTintColor = (props: IconTintProps) => {
  let result = mapToTheme('components.link.icon.tintColor')(props)

  if (props.pressed) result = mapToTheme('components.link.pressed.icon.tintColor')(props)
  if (props.disabled) result = mapToTheme('components.link.disabled.icon.tintColor')(props)

  return result
}

export const LeftIcon = styled.View`
  padding-right: ${mapToTheme('components.link.leftIcon.paddingRight')};
`

export const RightIcon = styled.View`
  padding-left: ${mapToTheme('components.link.rightIcon.paddingLeft')};
`
