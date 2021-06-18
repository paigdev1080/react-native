import styled, { css } from 'styled-components/native'
import { styleFn } from 'styled-system'

type OpacityButtonProps = {
  right?: boolean
}
const opacityButtonRightCss: styleFn = ({ right: rightProp }) =>
  rightProp &&
  css`
    align-items: flex-end;
  `

export const OpacityButton = styled.TouchableOpacity.attrs({
  activeOpacity: 0.7,
})<OpacityButtonProps>`
  justify-content: center;
  width: 44px;
  height: 100%;

  ${opacityButtonRightCss}
`
