import styled from 'styled-components/native'
import { padding, PaddingProps } from 'styled-system'

import { getColor } from 'services/theme'

type ContainerProps = PaddingProps

export const Container = styled.View<ContainerProps>`
  background-color: ${getColor('backgroundAccent')};
  ${padding}
`
