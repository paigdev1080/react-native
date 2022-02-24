import { themeGet } from '@styled-system/theme-get'
import styled, { css } from 'styled-components/native'
import { BackgroundColorProps, styleFn } from 'styled-system'

import { getSpace } from 'services/theme'

type ContainerProps = { hidden?: boolean }
type IconContainerProps = BackgroundColorProps

const ICON_CONTAINER_SIZE = 42

const containerHiddenCss: styleFn = ({ hidden }) =>
  hidden &&
  css`
    opacity: 0;
  `

export const Container = styled.TouchableOpacity.attrs({ activeOpacity: 0.7 })<ContainerProps>`
  flex: 1;
  align-items: center;

  ${containerHiddenCss}
`

const backgroundColor: styleFn = ({ backgroundColor: color }) =>
  color &&
  css`
    background-color: ${themeGet(color)};
  `

export const IconContainer = styled.View<IconContainerProps>`
  align-items: center;
  justify-content: center;
  width: ${ICON_CONTAINER_SIZE}px;
  height: ${ICON_CONTAINER_SIZE}px;
  border-radius: ${getSpace(2)}px;

  ${backgroundColor}
`
