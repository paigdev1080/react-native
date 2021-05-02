import { TouchableOpacity } from 'react-native-gesture-handler'
import styled from 'styled-components/native'
import { padding, PaddingProps } from 'styled-system'

import { backArrowIcon } from 'assets/images'

import { Icon } from 'components/ui'

type ContainerProps = PaddingProps

export const Container = styled(TouchableOpacity).attrs({
  activeOpacity: 0.7,
})<ContainerProps>`
  height: 56px;
  flex-direction: row;
  align-items: center;

  ${padding}
`

export const ChevronIcon = styled(Icon).attrs({
  glyph: backArrowIcon,
  tintColor: 'settings.profileCard.chevronIcon.tintColor',
})`
  width: 8px;
  height: 14px;
  transform: rotateY(180deg);
`
