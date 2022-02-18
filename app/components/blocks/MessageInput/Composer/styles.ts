import { TextInputProps, TouchableWithoutFeedbackProps } from 'react-native'
import { themeGet } from '@styled-system/theme-get'
import styled from 'styled-components/native'
import {
  height,
  HeightProps,
  lineHeight,
  maxHeight,
  MaxHeightProps,
  padding,
  PaddingProps,
  right,
  RightProps,
} from 'styled-system'

import { forPlatform } from 'services/picking'
import { mapToTheme, ThemeProps } from 'services/theme'

type InputContainerProps = ThemeProps & PaddingProps & TouchableWithoutFeedbackProps

export const Container = styled.View<InputContainerProps>`
  flex: 1;
  flex-direction: row;
  background-color: ${mapToTheme('components.composer.inputContainer.bg')};
  border-radius: 8px;

  ${padding}
`

type InputProps = ThemeProps & HeightProps & MaxHeightProps & PaddingProps & TextInputProps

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
  max-height: 50px;
  font-family: ${themeGet('fonts.primary')};
  font-weight: ${themeGet('fontWeights.0')};

  ${height}
  ${padding}
  ${lineHeight}
  ${maxHeight}
`

export const StickersButton = styled.TouchableOpacity<RightProps>`
  position: absolute;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 33px;

  ${right}
`
