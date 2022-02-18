import { TextInputProps } from 'react-native'
import { themeGet } from '@styled-system/theme-get'
import styled, { css } from 'styled-components/native'
import { padding, PaddingProps, styleFn } from 'styled-system'

import { mapToTheme, ThemeProps } from 'services/theme'

type ContainerProps = ThemeProps &
  PaddingProps &
  TextInputProps & {
    stretch?: boolean
  }

const containerStretchCss: styleFn = ({ stretch }: ContainerProps) =>
  stretch &&
  css`
    flex: 1;
  `

export const Container = styled.TextInput.attrs((props: ContainerProps) => ({
  selectionColor: mapToTheme('components.searchInput.container.selectionColor')(props),
  placeholderTextColor: mapToTheme('components.searchInput.container.placeholderTextColor')(props),
  autoCorrect: false,
  autoFocus: true,
}))<ContainerProps>`
  height: 29px;
  border-radius: 18px;
  font-size: ${mapToTheme('components.searchInput.container.fontSize')};
  color: ${mapToTheme('components.searchInput.container.color')};
  background-color: ${mapToTheme('components.searchInput.container.bg')};
  font-family: ${themeGet('fonts.primary')};
  font-weight: ${themeGet('fontWeights.1')};

  ${padding}
  ${containerStretchCss}
`
