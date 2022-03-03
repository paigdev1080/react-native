import styled from 'styled-components/native'
import { mapToTheme } from 'styled-map'

import { ThemeProps } from 'services/theme'

const CONTENT = {
  WIDTH: 44,
  HEIGHT: 24,
}
const BUBBLE = {
  SIZE: 16,
  INSET: 4,
}
export const BUBBLE_INACTIVE_LEFT = BUBBLE.INSET
export const BUBBLE_ACTIVE_LEFT = CONTENT.WIDTH - BUBBLE.SIZE - BUBBLE.INSET

export const bubbleColor = (props: ThemeProps) =>
  mapToTheme('components.switch.bubble.bg')(props)(props)

export const contentColor = (props: ThemeProps) =>
  mapToTheme('components.switch.content.bg')(props)(props)

export const Content = styled.View`
  flex-direction: row;
  width: ${CONTENT.WIDTH}px;
  height: ${CONTENT.HEIGHT}px;
  border-radius: ${CONTENT.HEIGHT / 2}px;
`

export const Bubble = styled.View`
  position: absolute;
  top: ${BUBBLE.INSET}px;
  left: 0;
  width: ${BUBBLE.SIZE}px;
  height: ${BUBBLE.SIZE}px;
  border-radius: ${BUBBLE.SIZE / 2}px;
`
