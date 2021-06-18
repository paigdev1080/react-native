import styled from 'styled-components/native'
import { padding, PaddingProps } from 'styled-system'

import { getColor, getSpace } from 'services/theme'

const HEADER_BORDER_RADIUS = 20

export const Header = styled.View`
  height: 54px;
  background-color: ${getColor('background')};
  border-top-left-radius: ${HEADER_BORDER_RADIUS}px;
  border-top-right-radius: ${HEADER_BORDER_RADIUS}px;
`

export const Content = styled.View<PaddingProps>`
  padding: ${getSpace(4)}px ${getSpace(6)}px;
  background-color: ${getColor('background')};

  ${padding}
`

export const ActivityIndicator = styled.ActivityIndicator.attrs((props) => ({
  color: getColor('genericPrimary')(props),
}))``
