import { themeGet } from '@styled-system/theme-get'
import styled, { css } from 'styled-components/native'
import { BackgroundColorProps, styleFn } from 'styled-system'

type ContainerProps = BackgroundColorProps

const containerBackgroundColor: styleFn = ({ backgroundColor: color }) =>
  color &&
  css`
    background-color: ${themeGet(color)};
  `

export const Container = styled.View<ContainerProps>`
  height: 30;
  width: 30;
  border-radius: 15px;
  margin: 0 10px 6px 10px;

  justify-content: center;
  align-items: center;

  ${containerBackgroundColor}
`
export const SeparatorContainer = styled.View`
  height: 30;
  width: 60;
  justify-content: center;
`
export const LabelContainer = styled.View`
  position: absolute;
  bottom: -12;
`
