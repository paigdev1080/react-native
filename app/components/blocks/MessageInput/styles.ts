import { TouchableOpacity } from 'react-native-gesture-handler'
import styled from 'styled-components/native'
import { margin, MarginProps } from 'styled-system'

import { chevronDownIcon, chevronUpIcon } from 'assets/images'

import { Icon } from 'components/ui'

type EditMessageProps = MarginProps

export const ChevronUpIcon = styled(Icon).attrs({
  glyph: chevronUpIcon,
  tintColor: 'messageInput.chevronUpIcon.tintColor',
  width: 14,
  height: 8,
})``

export const ChevronDownIcon = styled(Icon).attrs({
  glyph: chevronDownIcon,
  tintColor: 'messageInput.chevronDownIcon.tintColor',
  width: 14,
  height: 8,
})``

export const EditMessage = styled(TouchableOpacity).attrs({
  activeOpacity: 0.7,
})<EditMessageProps>`
  flex-direction: row;
  align-items: center;

  ${margin}
`
