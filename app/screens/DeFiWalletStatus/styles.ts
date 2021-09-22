import styled from 'styled-components/native'
import { padding, PaddingProps } from 'styled-system'

import { ThemeProps } from 'services/theme'

type ContainerProps = PaddingProps & ThemeProps

export const Container = styled.View<ContainerProps>`
  ${padding}
  flex: 1;
  justify-content: space-between;
  align-items: center;
`
