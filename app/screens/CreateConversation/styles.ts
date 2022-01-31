import { TouchableOpacity } from 'react-native'
import styled from 'styled-components/native'
import { padding, PaddingProps } from 'styled-system'

import { mapToTheme, ThemeProps } from 'services/theme'

type ContainerProps = PaddingProps & ThemeProps

export const Container = styled.View<ContainerProps>`
  background-color: ${mapToTheme('screen.createConversation.contactsTitle.backgroundColor')};
  ${padding}
`

type MenuButtonProps = PaddingProps

export const MenuButton = styled(TouchableOpacity)<MenuButtonProps>`
  flex-direction: row;
  ${padding}
`

type FooterProps = PaddingProps

export const Footer = styled.View<FooterProps>`
  position: absolute;
  bottom: 0;
  right: 0;
  left: 0;

  ${padding}
`
