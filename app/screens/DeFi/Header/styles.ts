import styled from 'styled-components/native'
import { padding, PaddingProps } from 'styled-system'

import { mapToTheme, ThemeProps } from 'services/theme'

type ContainerProps = PaddingProps & ThemeProps

export const Container = styled.View<ContainerProps>`
  ${padding}
  background-color: ${mapToTheme('components.header.generic.background')};
`
