import { TextInputProps, TouchableOpacityProps } from 'react-native'
import { TouchableOpacity } from 'react-native-gesture-handler'
import styled from 'styled-components/native'
import { margin, MarginProps, padding, PaddingProps } from 'styled-system'

import { backArrowIcon } from 'assets/images'

import { mapToTheme, styles, ThemeProps } from 'services/theme'

import Utils from 'utils'

import { Icon } from 'components/ui'

export const Container = styled.View`
  background-color: ${mapToTheme('components.searchHeader.container.bg')};
`

type InputProps = ThemeProps & PaddingProps & TextInputProps

export const Input = styled.TextInput.attrs((props: InputProps) => ({
  selectionColor: mapToTheme('components.searchHeader.input.selectionColor')(props),
  placeholderTextColor: mapToTheme('components.searchHeader.input.placeholderTextColor')(props),
  autoCorrect: false,
  autoFocus: true,
}))<InputProps>`
  flex: 1;
  height: 29px;
  border-radius: 18px;
  font-size: ${mapToTheme('components.searchHeader.input.fontSize')};
  color: ${mapToTheme('components.searchHeader.input.color')};
  background-color: ${mapToTheme('components.searchHeader.input.bg')};

  ${padding}
  ${styles.fontFamily({ medium: true })}
`

type ActionButtonProps = MarginProps & TouchableOpacityProps

export const ActionButton = styled(TouchableOpacity).attrs({
  hitSlop: Utils.Presentational.getHitSlop(12),
})<ActionButtonProps>`
  flex-direction: row;
  align-items: center;

  ${margin}
`

export const ChevronIcon = styled(Icon).attrs((props: ThemeProps) => ({
  glyph: backArrowIcon,
  tintColor: mapToTheme('components.searchHeader.chevronIcon.tintColor')(props),
}))`
  width: 8px;
  height: 14px;
`
