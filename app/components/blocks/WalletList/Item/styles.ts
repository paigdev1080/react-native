import styled, { css } from 'styled-components/native'
import { mapToTheme } from 'styled-map'
import { padding, PaddingProps, styleFn, width, WidthProps } from 'styled-system'

export type ContainerProps = PaddingProps &
  WidthProps & {
    coin: App.Coin
  }

export const Container = styled.TouchableOpacity.attrs({
  activeOpacity: 0.7,
})<ContainerProps>`
  background-color: ${mapToTheme('components.walletListItem.container.bg', 'coin')};
  height: 80px;
  border-radius: 4px;
  overflow: hidden;
  justify-content: space-between;

  ${padding}
  ${width}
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
