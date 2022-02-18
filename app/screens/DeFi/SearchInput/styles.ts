import { TextInputProps, TouchableWithoutFeedbackProps } from 'react-native'
import { themeGet } from '@styled-system/theme-get'
import styled from 'styled-components/native'
import { height, HeightProps, padding, PaddingProps } from 'styled-system'

import { forPlatform } from 'services/picking'
import { mapToTheme, ThemeProps } from 'services/theme'

type InputContainerProps = ThemeProps & PaddingProps & TouchableWithoutFeedbackProps

export const Container = styled.View<InputContainerProps>`
  flex-direction: row;
  background-color: ${mapToTheme('components.textInput.inner.backgroundColor')};
  border: 1px solid ${mapToTheme('components.textInput.inner.border.alertnativeColor')};
  border-radius: 8px;
  height: 46px;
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
  font-family: ${themeGet('fonts.primary')};
  font-weight: ${themeGet('fontWeights.0')};

  ${height}
  ${padding}
`

export const SearchButton = styled.TouchableOpacity`
  width: 15px;
  height: 15px;
`
