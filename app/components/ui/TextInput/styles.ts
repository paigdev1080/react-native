import { themeGet } from '@styled-system/theme-get'
import styled, { css } from 'styled-components/native'
import { margin, MarginProps, styleFn } from 'styled-system'

import { getColor, mapToTheme, ThemeProps } from 'services/theme'

export type ContainerProps = MarginProps

export const Container = styled.TouchableOpacity.attrs({ activeOpacity: 1 })<ContainerProps>`
  ${margin}
`

const innerFocusedCss: styleFn = ({ focused }) =>
  focused &&
  css`
    border-color: ${mapToTheme('components.textInput.focused.inner.border.color')};
  `

const innerErrorCss: styleFn = ({ error }) =>
  error &&
  css`
    border-color: ${mapToTheme('components.textInput.error.inner.border.color')};
  `

const innerDisabledCss: styleFn = ({ disabled }) =>
  disabled &&
  css`
    background-color: ${mapToTheme('components.textInput.disabled.inner.backgroundColor')};
  `

const innerSiblingAboveCss: styleFn = ({ siblingAbove }) =>
  siblingAbove &&
  css`
    border-top-width: 0.5px;
    border-top-left-radius: 0;
    border-top-right-radius: 0;
  `

const innerSiblingBelowCss: styleFn = ({ siblingBelow }) =>
  siblingBelow &&
  css`
    border-bottom-width: ${mapToTheme('components.textInput.siblingBelow.inner.borderBottomWidth')};
    border-bottom-left-radius: 0;
    border-bottom-right-radius: 0;
  `

export const Inner = styled.View`
  flex-direction: row;
  align-items: center;
  height: ${mapToTheme('components.textInput.inner.height')};
  border-width: ${mapToTheme('components.textInput.inner.border.width')};
  border-color: ${mapToTheme('components.textInput.inner.border.color')};
  border-radius: ${mapToTheme('components.textInput.inner.border.radius')};
  background-color: ${mapToTheme('components.textInput.inner.backgroundColor')};
  overflow: visible;

  ${innerFocusedCss}
  ${innerErrorCss}
  ${innerDisabledCss}
  ${innerSiblingAboveCss}
  ${innerSiblingBelowCss}
`

export const Stack = styled.View`
  flex: 1;
  margin-top: ${mapToTheme('components.textInput.stack.marginTop')};
  margin-horizontal: ${mapToTheme('components.textInput.stack.marginHorizontal')};
  overflow: visible;
`

const inputDisabledCss: styleFn = ({ disabled }) =>
  disabled &&
  css`
    color: ${mapToTheme('components.textInput.disabled.input.color')};
  `

type TextInputProps = ThemeProps & {
  disabled?: boolean
}

export const Input = styled.TextInput.attrs((props: TextInputProps) => ({
  editable: !props.disabled,
  selectionColor: mapToTheme('components.textInput.input.selectionColor')(props),
  underlineColorAndroid: getColor('clear')(props),
}))<TextInputProps>`
  flex: 1;
  padding: 0;
  padding-top: 0; /* NOTE: iOS has paddingTop set for multiline input */
  height: ${mapToTheme('components.textInput.input.height')};
  color: ${mapToTheme('components.textInput.input.color')};
  font-size: ${mapToTheme('components.textInput.input.fontSize')};
  font-family: ${themeGet('fonts.primary')};
  font-weight: ${themeGet('fontWeights.0')};

  ${inputDisabledCss}
`

export const LeftAccessory = styled.View`
  align-items: center;
  justify-content: center;
  padding-left: ${mapToTheme('components.textInput.leftAccessory.paddingLeft')};
  padding-right: ${mapToTheme('components.textInput.leftAccessory.paddingRight')};
`

export const RightAccessory = styled.View`
  align-items: center;
  justify-content: center;
  padding-left: ${mapToTheme('components.textInput.rightAccessory.paddingLeft')};
  padding-right: ${mapToTheme('components.textInput.rightAccessory.paddingRight')};
`
