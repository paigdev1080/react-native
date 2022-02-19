import { themeGet } from '@styled-system/theme-get'
import styled from 'styled-components/native'
import { space, SpaceProps } from 'styled-system'

export type ContainerProps = SpaceProps

export const Container = styled.View<ContainerProps>`
  height: 20px;
  min-width: 30px;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  background-color: ${themeGet('colors.accent')};

  ${space}
`
