import { TextInputProps, TouchableWithoutFeedbackProps } from 'react-native'
import { TouchableWithoutFeedback } from 'react-native-gesture-handler'
import styled from 'styled-components/native'
import { height, HeightProps, lineHeight, padding, PaddingProps } from 'styled-system'

import { forPlatform } from 'services/picking'
import { mapToTheme, styles, ThemeProps } from 'services/theme'

type InputContainerProps = ThemeProps & PaddingProps & TouchableWithoutFeedbackProps

export const InputContainer = styled(TouchableWithoutFeedback).attrs({
  containerStyle: {
    flex: 1,
  },
})<InputContainerProps>`
  flex-direction: row;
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
  flex: 1;
  font-size: ${mapToTheme('components.composer.input.fontSize')};
  line-height: ${mapToTheme('components.composer.input.lineHeight')};
  color: ${mapToTheme('components.composer.input.color')};

  ${height}
  ${padding}
  ${lineHeight}
  ${styles.fontFamily()}
`
