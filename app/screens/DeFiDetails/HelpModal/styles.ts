import styled from 'styled-components/native'
import { padding, PaddingProps } from 'styled-system'

import { getColor, getSpace } from 'services/theme'

const HEADER_BORDER_RADIUS = 20

// export const Handle = styled.View`
//   height: 5px;
//   width: 50px;
//   background-color: ${getColor('background')};
//   border-radius: 20px;
//   margin-bottom: 8px;
//   align-self: center;
// `

export const Content = styled.View<PaddingProps>`
  padding: ${getSpace(6)}px ${getSpace(6)}px ${getSpace(4)}px ${getSpace(6)}px;
  background-color: ${getColor('background')};
  border-top-left-radius: ${HEADER_BORDER_RADIUS}px;
  border-top-right-radius: ${HEADER_BORDER_RADIUS}px;

  ${padding}
`

export const ActivityIndicator = styled.ActivityIndicator.attrs((props) => ({
  color: getColor('genericPrimary')(props),
}))``
