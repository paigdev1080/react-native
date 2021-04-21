import styled from 'styled-components/native'
import { mapToTheme } from 'styled-map'
import { WidthProps } from 'styled-system'

export type ContainerProps = WidthProps & {
  coin: App.Coin
}

export const Container = styled.View<ContainerProps>`
  background-color: ${mapToTheme('components.walletListItem.container.bg', 'coin')};
  height: 78px;
  border-radius: 4px;
`
