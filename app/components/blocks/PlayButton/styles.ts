import styled from 'styled-components/native'
import { margin, MarginProps, size } from 'styled-system'

import { pauseCircledIcon, playCircledIcon } from 'assets/images'

import { getColor, getSpace } from 'services/theme'

import { Icon } from 'components/ui'

export type ContainerProps = MarginProps

export const Container = styled.TouchableOpacity.attrs({
  activeOpacity: 0.7,
})<ContainerProps>`
  align-items: center;
  justify-content: center;
  background-color: ${getColor('block.playButton.background')};
  border-radius: ${getSpace(3)}px;

  ${margin}
  ${size}
`

const StateIcon = styled(Icon).attrs({
  size: 27,
})``

export const PauseIcon = styled(StateIcon).attrs({
  glyph: pauseCircledIcon,
})``

export const PlayIcon = styled(StateIcon).attrs({
  glyph: playCircledIcon,
})``

export const ActivityIndicator = styled.ActivityIndicator.attrs((props) => ({
  color: getColor('background')(props),
}))``
