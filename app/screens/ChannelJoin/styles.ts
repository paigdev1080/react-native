import { themeGet } from '@styled-system/theme-get'
import styled from 'styled-components/native'
import { margin, MarginProps } from 'styled-system'

export const ActionButton = styled.TouchableOpacity.attrs({ activeOpacity: 0.7 })<MarginProps>`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  height: 56px;
  background-color: ${themeGet('colors.accent')};
  border-radius: ${themeGet('space.2')}px;

  ${margin}
`

export const NotFoundContainer = styled.View`
  align-items: center;
  justify-content: center;
  width: 260px;
  padding: ${themeGet('space.6')}px 0;
  background-color: ${themeGet('colors.primary')};
  border-radius: ${themeGet('space.2')}px;
`
