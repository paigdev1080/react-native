import styled from 'styled-components/native'

import { getSpace } from 'services/theme'

export const CONTAINER_SIZE = 220
export const INTER_ITEM_SIZE = 4
export const ITEM_SIZE = (CONTAINER_SIZE - INTER_ITEM_SIZE) / 2

export const Container = styled.View`
  justify-content: space-between;
  width: ${CONTAINER_SIZE}px;
  height: ${CONTAINER_SIZE}px;
`

export const MoreCover = styled.TouchableOpacity.attrs({
  activeOpacity: 0.7,
})`
  align-items: center;
  justify-content: center;
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  border-radius: ${getSpace(2)}px;
  background-color: rgba(0, 0, 0, 0.5);
`
