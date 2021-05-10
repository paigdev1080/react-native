import styled from 'styled-components/native'
import { margin, MarginProps } from 'styled-system'

export const Button = styled.TouchableOpacity.attrs({ activeOpacity: 0.7 })<MarginProps>`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  ${margin}
`
