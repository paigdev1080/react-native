import styled from 'styled-components/native'
import { left, LeftProps, right, RightProps } from 'styled-system'

type OpacityButtonProps = LeftProps & RightProps

export const OpacityButton = styled.TouchableOpacity.attrs({
  activeOpacity: 0.7,
})<OpacityButtonProps>`
  height: 100%;
  position: relative;
  justify-content: center;
  align-items: flex-end;
  ${right}
  ${left}
`
