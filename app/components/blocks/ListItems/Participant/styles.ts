import styled from 'styled-components/native'
import { margin, MarginProps, padding, PaddingProps } from 'styled-system'

import Utils from 'utils'

export type ContainerProps = PaddingProps

export const Container = styled.TouchableOpacity.attrs({
  activeOpacity: 0.75,
})<ContainerProps>`
  flex-direction: row;
  align-items: center;

  ${padding}
`

export const Actions = styled.TouchableOpacity.attrs({
  hitSlop: Utils.Presentational.getHitSlop(20),
})<MarginProps>`
  ${margin}
`
