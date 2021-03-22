import styled, { css } from 'styled-components/native'
import { styleFn } from 'styled-system'

import { getColor, getSpace } from 'services/theme'

import IconUI from 'components/ui/Icon'

export const itemColor = ({ pressed, style }) => {
  if (style === 'destructive') return 'statusNegative'
  return pressed ? 'genericPrimaryActive' : 'genericPrimary'
}

const containerPressedCss: styleFn = ({ pressed, color }) =>
  pressed &&
  css`
    border-top-width: 1px;
    border-top-color: ${getColor(color)};
    border-bottom-width: 1px;
    border-bottom-color: ${getColor(color)};
  `

type ContainerProps = {
  color: string
  pressed: boolean
}

export const Container = styled.View<ContainerProps>`
  height: 44px;
  flex-direction: row;
  align-items: center;
  padding-horizontal: ${getSpace(5)}px;

  ${containerPressedCss}
`

export const Icon = styled(IconUI)`
  position: absolute;
`
