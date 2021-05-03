import styled from 'styled-components/native'
import { mapToTheme } from 'styled-map'
import { padding, PaddingProps, right, RightProps, top, TopProps } from 'styled-system'

export type ContainerProps = PaddingProps & {
  coin: App.Coin
}

export const Container = styled.TouchableOpacity<ContainerProps>`
  flex: 1;
  justify-content: space-between;
  height: 96px;
  border-radius: 4px;
  overflow: hidden;
  background-color: ${mapToTheme('components.walletListItem.container.bg', 'coin')};

  ${padding}
`

export type CircleProps = RightProps & TopProps

export const Circle = styled.View<CircleProps>`
  position: absolute;
  width: 96px;
  aspect-ratio: 1;
  border-radius: 48px;
  background-color: ${mapToTheme('components.walletListItem.circle.bg', 'coin')};

  ${right}
  ${top}
`
