import { TouchableOpacityProps } from 'react-native'
import { TouchableOpacity } from 'react-native-gesture-handler'
import styled from 'styled-components/native'
import { margin, MarginProps } from 'styled-system'

import { backArrowIcon } from 'assets/images'

import { getColor, ThemeProps } from 'services/theme'

import Utils from 'utils'

import { Icon, Text as TextUI } from 'components/ui'

export const Container = styled.View`
  background-color: ${getColor('header.container.bg')};
`

type ActionButtonProps = MarginProps & TouchableOpacityProps

export const Edge = styled.View`
  width: 15%;
  height: 100%;
`

export const ActionButton = styled(TouchableOpacity).attrs({
  hitSlop: Utils.Presentational.getHitSlop(12),
  activeOpacity: 0.7,
})<ActionButtonProps>`
  height: 100%;
  flex-direction: row;
  align-items: center;

  ${margin}
`

export const ChevronIcon = styled(Icon).attrs((props: ThemeProps) => ({
  glyph: backArrowIcon,
  tintColor: getColor('header.chevronIcon.tintColor')(props),
}))`
  width: 8px;
  height: 14px;
`

export const Text = styled(TextUI)`
  color: ${getColor('header.text.color')};
  text-align: center;
`
