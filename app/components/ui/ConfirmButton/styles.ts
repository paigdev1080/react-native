import styled, { css } from 'styled-components/native'
import { height, HeightProps, margin, MarginProps, styleFn, width, WidthProps } from 'styled-system'

import { getColor, getSpace } from 'services/theme'

type ButtonProps = HeightProps &
  MarginProps &
  WidthProps & {
    secondary?: boolean
  }

const buttonSecondaryCss: styleFn = ({ secondary }) =>
  secondary &&
  css`
    background-color: ${getColor('screen.editProfile.statusForm.button.secondary.background')};
  `

export const Button = styled.TouchableOpacity<ButtonProps>`
  align-items: center;
  justify-content: center;
  padding: 0 ${getSpace(3)}px;
  border-radius: ${getSpace(2)}px;
  background-color: ${getColor('screen.editProfile.statusForm.button.primary.background')};

  ${height}
  ${margin}
  ${width}
  ${buttonSecondaryCss}
`
