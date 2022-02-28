import styled from 'styled-components/native'
import { margin, MarginProps } from 'styled-system'

import Utils from 'utils'

type ActionButtonProps = MarginProps

export const ActionButton = styled.TouchableOpacity.attrs({
  hitSlop: Utils.Presentational.getHitSlop(12),
  activeOpacity: 0.7,
})<ActionButtonProps>`
  height: 100%;
  flex-direction: row;
  align-items: center;

  ${margin}
`
