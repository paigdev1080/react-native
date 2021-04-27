import { TextInputProps } from 'react-native'
import styled, { css } from 'styled-components/native'
import { height, HeightProps, padding, PaddingProps, styleFn } from 'styled-system'

import { forPlatform } from 'services/picking'
import { mapToTheme, styles, ThemeProps } from 'services/theme'

type InputContainerProps = ThemeProps & PaddingProps

export const InputContainer = styled.View<InputContainerProps>`
  flex: 1;
  background-color: ${mapToTheme('components.composer.inputContainer.bg')};
  border-radius: 8px;

  ${padding}
`

type InputProps = ThemeProps &
  HeightProps &
  PaddingProps &
  TextInputProps & {
    stretch?: boolean
    singleLine?: boolean
  }

const inputSingleLineCss: styleFn = ({ singleLine }) =>
  singleLine &&
  forPlatform({
    ios: css`
      padding-top: 7px;
    `,
  })

export const Input = styled.TextInput.attrs((props: InputProps) => ({
  multiline: true,
  keyboardAppearance: 'default',
  underlineColorAndroid: 'transparent',
  enablesReturnKeyAutomatically: true,
  selectionColor: mapToTheme('components.composer.input.selectionColor')(props),
  placeholderTextColor: mapToTheme('components.composer.input.placeholderTextColor')(props),

  ...forPlatform({
    android: {
      textAlignVertical: 'center',
    },
  }),
}))`
  font-size: ${mapToTheme('components.composer.input.fontSize')};
  color: ${mapToTheme('components.composer.input.color')};

  ${height}
  ${padding}
  ${styles.fontFamily()}
  ${inputSingleLineCss}
`

// export const Container = styled.TextInput.attrs((props: ContainerProps) => ({
//   selectionColor: mapToTheme('components.searchInput.container.selectionColor')(props),
//   placeholderTextColor: mapToTheme('components.searchInput.container.placeholderTextColor')(props),
//   autoCorrect: false,
//   autoFocus: true,
// }))<ContainerProps>`
//   height: 29px;
//   border-radius: 18px;

//   ${padding}
//   ${styles.fontFamily({ medium: true })}
//   ${containerStretchCss}
// `
