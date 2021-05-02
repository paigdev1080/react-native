import styled from 'styled-components/native'
import { height, HeightProps, opacity, OpacityProps, padding, PaddingProps } from 'styled-system'

import { getColor, getSpace } from 'services/theme'

type ContainerProps = HeightProps & OpacityProps & PaddingProps

const EYE_ICON_CONTAINER_SIZE = 16

export const Container = styled.View<ContainerProps>`
  ${height}
  ${opacity}
  ${padding}
`

export const BalanceButtonContainer = styled.TouchableOpacity`
  justify-content: center;
  height: 100%;
  width: ${getSpace(6)}px;
`

export const EyeIconContainer = styled.View`
  align-items: center;
  justify-content: center;
  width: ${EYE_ICON_CONTAINER_SIZE}px;
  height: ${EYE_ICON_CONTAINER_SIZE}px;
  border-radius: ${EYE_ICON_CONTAINER_SIZE / 2}px;
  background-color: ${getColor('background')}57;
`
