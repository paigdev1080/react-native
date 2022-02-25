import styled from 'styled-components/native'
import { padding, PaddingProps } from 'styled-system'

import { getSpace } from 'services/theme'

export type ContainerProps = PaddingProps
export const IMAGE_SIZE = 50

export const Container = styled.TouchableOpacity.attrs({
  activeOpacity: 0.7,
})<ContainerProps>`
  flex-direction: row;
  flex: 1;
  padding: ${getSpace(5)}px;

  ${padding}
`
