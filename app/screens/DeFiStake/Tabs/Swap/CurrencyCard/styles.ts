import styled from 'styled-components/native'
import { padding, PaddingProps } from 'styled-system'

import { getColor, getSpace } from 'services/theme'

type Props = PaddingProps

export const Container = styled.View<Props>`
  border: solid 1px ${getColor('list.border.color')};
  border-radius: ${getSpace(2)}px;

  ${padding}
`
