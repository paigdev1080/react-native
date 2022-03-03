import styled from 'styled-components/native'
import { margin, MarginProps, padding, PaddingProps } from 'styled-system'

import Utils from 'utils'

type ActionButtonProps = MarginProps & PaddingProps

export const ActionButton = styled.TouchableOpacity.attrs({
  hitSlop: Utils.Presentational.getHitSlop(12),
  activeOpacity: 0.7,
})<ActionButtonProps>`
  height: 100%;
  flex-direction: row;
  align-items: center;

  ${margin}
  ${padding}
`
