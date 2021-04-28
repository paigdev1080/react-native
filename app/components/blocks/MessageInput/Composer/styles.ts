import { TextInputProps } from 'react-native'
import styled from 'styled-components/native'
import { height, HeightProps, lineHeight, padding, PaddingProps } from 'styled-system'

import { forPlatform } from 'services/picking'
import { mapToTheme, styles, ThemeProps } from 'services/theme'

type InputContainerProps = ThemeProps & PaddingProps

export const InputContainer = styled.View<InputContainerProps>`
  flex: 1;
  background-color: ${mapToTheme('components.composer.inputContainer.bg')};
  border-radius: 8px;

  ${padding}
`

type InputProps = ThemeProps & HeightProps & PaddingProps & TextInputProps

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
  line-height: ${mapToTheme('components.composer.input.lineHeight')};
  color: ${mapToTheme('components.composer.input.color')};

  ${height}
  ${padding}
  ${lineHeight}
  ${styles.fontFamily()}
`
