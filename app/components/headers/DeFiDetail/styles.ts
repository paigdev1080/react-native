import styled from 'styled-components/native'
import { padding, PaddingProps } from 'styled-system'

type ActionButtonProps = PaddingProps

export const ActionButton = styled.TouchableOpacity.attrs({
  activeOpacity: 0.7,
})<ActionButtonProps>`
  flex-direction: row;
  align-items: center;
  justify-content: flex-end;
  width: 40px;
  height: 100%;

  ${padding}
`
