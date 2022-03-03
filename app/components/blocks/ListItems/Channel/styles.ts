import { themeGet } from '@styled-system/theme-get'
import styled from 'styled-components/native'
import { padding, PaddingProps } from 'styled-system'

export type ContainerProps = PaddingProps

export const Container = styled.TouchableOpacity.attrs({
  activeOpacity: 0.75,
})<ContainerProps>`
  flex-direction: row;
  align-items: center;
  background-color: ${themeGet('colors.primary')};

  ${padding}
`
