import styled from 'styled-components/native'

export const BUTTON_WIDTH = 40
const BACK_ICON_CONTAINER_SIZE = 24

export const Button = styled.TouchableOpacity.attrs({
  activeOpacity: 0.7,
})`
  align-items: flex-end;
  justify-content: center;
  width: ${BUTTON_WIDTH}px;
  height: 100%;
`

export const BackIconContainer = styled.View`
  align-items: center;
  justify-content: center;
  width: ${BACK_ICON_CONTAINER_SIZE}px;
  height: ${BACK_ICON_CONTAINER_SIZE}px;
`
