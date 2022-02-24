import styled, { css } from 'styled-components/native'
import { mapToTheme } from 'styled-map'
import { padding, PaddingProps, styleFn, width, WidthProps } from 'styled-system'

import { backArrowIcon } from 'assets/images'

import { getColor, getSpace } from 'services/theme'

import { Icon } from 'components/ui'

export type ContainerProps = PaddingProps & WidthProps
export type WalletContainerProps = ContainerProps & {
  coin: App.Coin
}

export const Container = styled.TouchableOpacity.attrs({
  activeOpacity: 0.7,
})<ContainerProps>`
  justify-content: space-between;
  height: 56px;
  border-radius: 4px;
  overflow: hidden;

  ${padding}
  ${width}
`

export const AddWalletContainer = styled(Container)<ContainerProps>`
  align-items: center;
  justify-content: center;
  background-color: ${getColor('genericControlPale')};
`

export const WalletContainer = styled(Container)<WalletContainerProps>`
  background-color: ${getColor('backgroundAccent')};
`
export const IconContainer = styled.View<WalletContainerProps>`
  border-color: ${mapToTheme('components.walletListItem.container.bg', 'coin')};
  border-width: 1px;
  border-radius: 13px;
  height: 26px;
  width: 26px;
  margin-top: -12px;
`

export type CircleProps = {
  bottom?: boolean
  top?: boolean
}

const circleTopCss: styleFn = ({ top }) =>
  top &&
  css`
    top: -50%;
    right: -5%;
  `

const circleBottomCss: styleFn = ({ bottom }) =>
  bottom &&
  css`
    bottom: -60%;
    right: -15%;
  `

export const Circle = styled.View<CircleProps>`
  position: absolute;
  width: 96px;
  aspect-ratio: 1;
  border-radius: 48px;
  background-color: ${mapToTheme('components.walletListItem.circle.bg', 'coin')};

  ${circleBottomCss}
  ${circleTopCss}
`

export const ChevronIcon = styled(Icon).attrs({
  glyph: backArrowIcon,
  tintColor: 'text',
})`
  width: 8px;
  height: 14px;
  transform: rotateY(180deg);
`
