import styled from 'styled-components/native'
import { margin, MarginProps } from 'styled-system'

import Utils from 'utils'

type BackButtonProps = MarginProps & TouchableOpacityProps

export const BackButton = styled.TouchableOpacity.attrs({
  hitSlop: Utils.Presentational.getHitSlop(12),
})<BackButtonProps>`
  flex-direction: row;
  align-items: center;

  ${margin}
`
