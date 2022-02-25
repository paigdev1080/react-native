import { TouchableOpacityProps } from 'react-native'
import { TouchableOpacity } from 'react-native-gesture-handler'
import styled from 'styled-components/native'
import { margin, MarginProps, padding, PaddingProps } from 'styled-system'

import { arrowBackIcon } from 'assets/images'

import { getColor, mapToTheme, ThemeProps } from 'services/theme'

import Utils from 'utils'

import { Icon } from 'components/ui'

type ContainerProps = PaddingProps & ThemeProps

type ActionButtonProps = MarginProps & TouchableOpacityProps

export const Container = styled.View<ContainerProps>`
  ${padding}
`
export const Edge = styled.View``

export const ActionButton = styled(TouchableOpacity).attrs({
  hitSlop: Utils.Presentational.getHitSlop(12),
  activeOpacity: 0.7,
})<ActionButtonProps>`
  align-items: center;

  ${margin}
`

export const ChevronIcon = styled(Icon).attrs((props: ThemeProps) => ({
  glyph: arrowBackIcon,
  tintColor: 'text',
}))`
  width: 16px;
  height: 16px;
`
