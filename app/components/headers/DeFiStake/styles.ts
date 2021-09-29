import { TouchableOpacityProps } from 'react-native'
import { TouchableOpacity } from 'react-native-gesture-handler'
import styled from 'styled-components/native'
import { padding, PaddingProps } from 'styled-system'

import { backArrowIcon, crossIcon } from 'assets/images'

import { getColor, mapToTheme, ThemeProps } from 'services/theme'

import Utils from 'utils'

import { Icon } from 'components/ui'

type ContainerProps = PaddingProps & ThemeProps

type ActionButtonProps = TouchableOpacityProps

export const Container = styled.View<ContainerProps>`
  ${padding}
  background-color: ${mapToTheme('components.header.generic.background')};
  justify-content: center;
`
export const Edge = styled.View``

export const ActionButton = styled(TouchableOpacity).attrs({
  hitSlop: Utils.Presentational.getHitSlop(12),
  activeOpacity: 0.7,
})<ActionButtonProps>`
  align-items: center;
`

export const ChevronIcon = styled(Icon).attrs((props: ThemeProps) => ({
  glyph: backArrowIcon,
  tintColor: getColor('header.chevronIcon.tintColor')(props),
}))`
  width: 8px;
  height: 14px;
`

export const CloseIcon = styled(Icon).attrs((props: ThemeProps) => ({
  glyph: crossIcon,
  tintColor: getColor('header.chevronIcon.tintColor')(props),
}))`
  width: 11px;
  height: 11px;
`
