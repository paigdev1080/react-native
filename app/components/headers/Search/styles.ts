import { TextInputProps } from 'react-native'
import styled from 'styled-components/native'
import { padding, PaddingProps } from 'styled-system'

import { mapToTheme, styles, ThemeProps } from 'services/theme'

export const Container = styled.View`
  background-color: ${mapToTheme('components.searchHeader.container.bg')};
`

type InputProps = ThemeProps & PaddingProps & TextInputProps

export const Input = styled.TextInput.attrs((props: InputProps) => ({
  selectionColor: mapToTheme('components.searchHeader.input.selectionColor')(props),
  autoCorrect: false,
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
