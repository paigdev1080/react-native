import { themeGet } from '@styled-system/theme-get'
import styled from 'styled-components/native'

export const USER_IMAGE_SIZE = 50

export const Container = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  height: 74px;
  padding: 0 ${themeGet('space.6')}px;
`
