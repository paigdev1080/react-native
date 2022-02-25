import styled from 'styled-components/native'
import { margin, MarginProps, padding, PaddingProps } from 'styled-system'

import { getColor, getSpace } from 'services/theme'

export type ContainerProps = MarginProps & PaddingProps
type IconContainerProps = MarginProps

const ICON_CONTAINER_SIZE = 17

export const Container = styled.TouchableOpacity.attrs({
  activeOpacity: 0.6,
})<ContainerProps>`
  height: 56px;
  flex-direction: row;
  align-items: center;
  padding: 0 ${getSpace(5)}px;
  background-color: ${getColor('primary')};

  ${margin}
  ${padding}
`

export const IconContainer = styled.View<IconContainerProps>`
  align-items: center;
  justify-content: center;
  width: ${ICON_CONTAINER_SIZE}px;
  height: ${ICON_CONTAINER_SIZE}px;

  ${margin}
`
