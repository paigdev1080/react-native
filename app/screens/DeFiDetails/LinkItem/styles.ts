import styled from 'styled-components/native'
import { margin, MarginProps } from 'styled-system'

export type LinkProps = MarginProps

export const Link = styled.TouchableOpacity.attrs({
  activeOpacity: 0.7,
})<LinkProps>`
  flex-direction: row;

  ${margin}
`
