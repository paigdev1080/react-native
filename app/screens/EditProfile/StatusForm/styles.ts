import styled, { css } from 'styled-components/native'
import { margin, MarginProps, padding, PaddingProps, styleFn } from 'styled-system'

import { getColor, getSpace } from 'services/theme'

const HEADER_BORDER_RADIUS = 20
export const BUTTON_HEIGHT = 32

type ButtonProps = MarginProps & {
  secondary?: boolean
}

export const Header = styled.View`
  height: 54px;
  background-color: ${getColor('background')};
  border-top-left-radius: ${HEADER_BORDER_RADIUS}px;
  border-top-right-radius: ${HEADER_BORDER_RADIUS}px;
`

export const Content = styled.View<PaddingProps>`
  padding: ${getSpace(4)}px ${getSpace(6)}px;
  background-color: ${getColor('background')};

  ${padding}
`

const buttonSecondaryCss: styleFn = ({ secondary }) =>
  secondary &&
  css`
    background-color: ${getColor('screen.editProfile.statusForm.button.secondary.background')};
  `

export const Button = styled.TouchableOpacity<ButtonProps>`
  align-items: center;
  justify-content: center;
  height: ${BUTTON_HEIGHT}px;
  padding: 0 ${getSpace(3)}px;
  border-radius: ${getSpace(2)}px;
  background-color: ${getColor('screen.editProfile.statusForm.button.primary.background')};

  ${margin}
  ${buttonSecondaryCss}
`

export const ActivityIndicator = styled.ActivityIndicator.attrs((props) => ({
  color: getColor('genericPrimary')(props),
}))``
