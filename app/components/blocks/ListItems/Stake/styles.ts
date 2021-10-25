import styled from 'styled-components/native'
import { padding, PaddingProps } from 'styled-system'

import { mapToTheme, ThemeProps } from 'services/theme'

export type ContainerProps = PaddingProps & ThemeProps

export const Container = styled.TouchableOpacity.attrs({
  activeOpacity: 0.7,
})<ContainerProps>`
  ${padding}
  background-color: ${mapToTheme('colors.list.background')};
  border: 1px solid ${mapToTheme('colors.list.border')};
  border-radius: 8px;
`
