import { TouchableWithoutFeedback } from 'react-native-gesture-handler'
import styled from 'styled-components/native'
import { mapToTheme } from 'styled-map'

import { ThemeProps } from 'services/theme'

export const BUBBLE_INACTIVE_LEFT = 0
export const BUBBLE_ACTIVE_LEFT = 15

export const bubbleColor = (props: ThemeProps) =>
  mapToTheme('components.switch.bubble.bg')(props)(props)

export const contentColor = (props: ThemeProps) =>
  mapToTheme('components.switch.content.bg')(props)(props)

export const Container = styled(TouchableWithoutFeedback)``

export const Content = styled.View`
  flex-direction: row;
  width: 33px;
  height: 14px;
  border-radius: 7px;
`

export const Bubble = styled.View`
  position: absolute;
  top: -2px;
  left: 0;
  width: 18px;
  aspect-ratio: 1;
  border-radius: 9px;
`
