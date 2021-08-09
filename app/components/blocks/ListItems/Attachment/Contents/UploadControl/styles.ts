import styled from 'styled-components/native'

export const CONTAINER_SIZE = 36

// TODO: take color from theme
export const Container = styled.TouchableOpacity.attrs({
  activeOpacity: 0.7,
})`
  align-items: center;
  justify-content: center;
  width: ${CONTAINER_SIZE}px;
  height: ${CONTAINER_SIZE}px;
  border-radius: ${CONTAINER_SIZE / 2}px;
  background-color: #0000007f;
`

export const ProgressContainer = styled.View`
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
`
