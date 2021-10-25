import { TouchableWithoutFeedback } from 'react-native-gesture-handler'
import { UIActivityIndicator } from 'react-native-indicators'
import styled, { css } from 'styled-components/native'
import {
  margin,
  MarginProps,
  padding,
  PaddingProps,
  styleFn,
  width,
  WidthProps,
} from 'styled-system'

import { mapToTheme, styles, ThemeProps } from 'services/theme'

const containerPressedCss: styleFn = ({ pressed }) =>
  pressed &&
  css`
    background-color: ${mapToTheme('components.button.pressed.container.backgroundColor')};
  `

const containerOutlineCss: styleFn = ({ outline }) =>
  outline &&
  css`
    background-color: ${mapToTheme('components.button.outline.container.backgroundColor')};
  `

const containerDisabledCss: styleFn = ({ disabled, loading, outline }) => {
  if (!disabled || loading) return undefined

  return outline
    ? css`
        border-color: ${mapToTheme('components.button.outlineDisabled.container.border.color')};
      `
    : css`
        border-color: ${mapToTheme('components.button.disabled.container.border.color')};
        background-color: ${mapToTheme('components.button.disabled.container.backgroundColor')};
      `
}

const containerHasIconCss: styleFn = ({ hasIcon, hasTitle }) => {
  if (!hasIcon || hasTitle) return undefined

  return css`
    width: ${mapToTheme('components.button.hasIcon.container.size')};
    height: ${mapToTheme('components.button.hasIcon.container.size')};
    border-radius: ${mapToTheme('components.button.hasIcon.container.border.radius')};
  `
}

const containerCircleCss: styleFn = ({ hasIcon, hasTitle, circle }) => {
  if (!hasIcon || hasTitle || !circle) return undefined

  return css`
    width: ${mapToTheme('components.button.circle.container.size')};
    height: ${mapToTheme('components.button.circle.container.size')};
    border-radius: ${mapToTheme('components.button.circle.container.border.radius')};
  `
}

const containerStretchStyle: styleFn = ({ stretch }) =>
  stretch && {
    flex: 1,
  }

export type ContainerProps = MarginProps & PaddingProps & WidthProps

export const Container = styled(TouchableWithoutFeedback).attrs((props) => ({
  containerStyle: {
    flexShrink: 1,

    ...containerStretchStyle(props),
    ...margin(props),
    ...padding(props),
  },
}))`
  align-items: center;
  justify-content: center;
  background-color: ${mapToTheme('components.button.container.backgroundColor')};
  height: ${mapToTheme('components.button.container.height')};
  min-width: ${mapToTheme('components.button.container.minWidth')};
  border-radius: ${mapToTheme('components.button.container.border.radius')};
  border-width: ${mapToTheme('components.button.container.border.width')};
  border-color: ${mapToTheme('components.button.container.border.color')};
  padding-horizontal: ${mapToTheme('components.button.container.paddingHorizontal')};

  ${width}
  ${containerDisabledCss}
  ${containerOutlineCss}
  ${containerPressedCss}
  ${containerHasIconCss}
  ${containerCircleCss}
`

const titlePressedCss: styleFn = ({ pressed }) =>
  pressed &&
  css`
    color: ${mapToTheme('components.button.pressed.title.color')};
  `

const titleOutlineCss: styleFn = ({ outline }) =>
  outline &&
  css`
    color: ${mapToTheme('components.button.outline.title.color')};
  `

const titleDisabledCss: styleFn = ({ disabled }) =>
  disabled &&
  css`
    color: ${mapToTheme('components.button.disabled.title.color')};
  `

const titleOutlineDisabledCss: styleFn = ({ outline, disabled }) =>
  outline &&
  disabled &&
  css`
    color: ${mapToTheme('components.button.outlineDisabled.title.color')};
  `

export const Title = styled.Text.attrs({
  numberOfLines: 1,
})`
  color: ${mapToTheme('components.button.title.color')};
  font-size: ${mapToTheme('components.button.title.fontSize')};
  line-height: ${mapToTheme('components.button.title.lineHeight')};
  flex-shrink: 1;

  ${titleOutlineCss}
  ${titleDisabledCss}
  ${titleOutlineDisabledCss}
  ${titlePressedCss}
  ${styles.fontFamily}
`

type IndicatorColorProps = ThemeProps & {
  outline?: boolean
  disabled?: boolean
}

const indicatorColor = (props: IndicatorColorProps) => {
  let result = mapToTheme('components.button.indicator.color')(props)

  if (props.outline) result = mapToTheme('components.button.outline.indicator.color')(props)
  if (props.outline && props.disabled)
    result = mapToTheme('components.button.outlineDisabled.indicator.color')(props)

  return result
}

export const Indicator = styled(UIActivityIndicator).attrs((props: ThemeProps) => ({
  color: indicatorColor(props),
  size: mapToTheme('components.button.indicator.size')(props),
}))``

type IconTintProps = ThemeProps & {
  outline?: boolean
  pressed: boolean
  disabled?: boolean
}

export const iconTintColor = (props: IconTintProps) => {
  let result = mapToTheme('components.button.icon.tintColor')(props)

  if (props.outline) result = mapToTheme('components.button.outline.icon.tintColor')(props)
  if (props.pressed) result = mapToTheme('components.button.pressed.icon.tintColor')(props)
  if (props.outline && props.disabled)
    result = mapToTheme('components.button.outlineDisabled.icon.tintColor')(props)

  return result
}

export const IconContainer = styled.View`
  align-items: center;
  justify-content: center;
  overflow: hidden;

  ${styles.absoluteFullSize()}
`
