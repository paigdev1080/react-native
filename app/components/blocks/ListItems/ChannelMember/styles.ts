import { themeGet } from '@styled-system/theme-get'
import styled from 'styled-components/native'

export const Container = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  height: 64px;
  padding: 0 ${themeGet('space.5')}px;
  background-color: ${themeGet('colors.primary')};
`

export const ActionButton = styled.TouchableOpacity`
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 100%;
`
