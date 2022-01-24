import { TouchableOpacity, TouchableOpacityProps } from 'react-native'
import styled, { css } from 'styled-components/native'
import { margin, padding, PaddingProps, styleFn, width } from 'styled-system'

import { backArrowIcon } from 'assets/images'

import { getColor, getSpace, mapToTheme, ThemeProps } from 'services/theme'

import Utils from 'utils'

import { Icon } from 'components/ui'

type ContainerProps = PaddingProps & ThemeProps

type ActionButtonProps = TouchableOpacityProps & {
  left?: boolean
  right?: boolean
}

export const Container = styled.View<ContainerProps>`
  justify-content: center;
  background-color: ${mapToTheme('components.header.generic.background')};

  ${padding}
`
const actionButtonLeftCss: styleFn = ({ left }) =>
  left &&
  css`
    left: ${getSpace(5)}px;
  `

const actionButtonRightCss: styleFn = ({ right }: ActionButtonProps) =>
  right &&
  css`
    right: ${getSpace(5)}px;
  `

export const ActionButton = styled(TouchableOpacity).attrs({
  hitSlop: Utils.Presentational.getHitSlop(12),
  activeOpacity: 0.7,
})<ActionButtonProps>`
  position: absolute;
  justify-content: center;
  height: 28px;
  width: 60px;

  ${margin}
  ${padding}

  ${actionButtonLeftCss}
  ${actionButtonRightCss}
`

export const ChevronIcon = styled(Icon).attrs((props: ThemeProps) => ({
  glyph: backArrowIcon,
  tintColor: getColor('header.chevronIcon.tintColor')(props),
}))`
  width: 8px;
  height: 14px;
`
