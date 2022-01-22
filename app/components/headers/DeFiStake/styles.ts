import { TouchableOpacityProps } from 'react-native'
import { TouchableOpacity } from 'react-native-gesture-handler'
import styled from 'styled-components/native'
import { padding, PaddingProps, SpaceProps } from 'styled-system'

import { backArrowIcon } from 'assets/images'

import { getColor, mapToTheme, ThemeProps } from 'services/theme'

import Utils from 'utils'

import { Icon } from 'components/ui'

type ContainerProps = PaddingProps & ThemeProps

type ActionButtonProps = TouchableOpacityProps & SpaceProps

export const Container = styled.View<ContainerProps>`
  justify-content: center;
  background-color: ${mapToTheme('components.header.generic.background')};

  ${padding}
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
