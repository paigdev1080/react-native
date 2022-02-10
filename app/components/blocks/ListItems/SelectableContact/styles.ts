import { themeGet } from '@styled-system/theme-get'
import styled from 'styled-components/native'
import { padding, PaddingProps } from 'styled-system'

export type ContainerProps = PaddingProps

export const Container = styled.TouchableOpacity.attrs({
  activeOpacity: 0.75,
})<ContainerProps>`
  flex: 1;
  flex-direction: row;
  align-items: center;

  ${padding}
`

export const Indicator = styled.View`
  position: absolute;
  bottom: 0;
  right: 0;
  width: 20px;
  aspect-ratio: 1;
  border-radius: 10px;
  align-items: center;
  justify-content: center;
  background-color: ${themeGet('colors.success')};
`
