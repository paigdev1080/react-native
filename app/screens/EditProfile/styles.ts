import { themeGet } from '@styled-system/theme-get'
import styled from 'styled-components/native'
import { margin, MarginProps } from 'styled-system'

export const ActionButton = styled.TouchableOpacity.attrs({
  activeOpacity: 0.75,
})<MarginProps>`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  min-width: 166px;
  height: 40px;
  padding: 0 ${themeGet('space.4')}px;
  background-color: ${themeGet('colors.accent')};
  border-radius: ${themeGet('space.2')}px;

  ${margin}
`
