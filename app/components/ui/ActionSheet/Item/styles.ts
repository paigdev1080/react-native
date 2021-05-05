import styled, { css } from 'styled-components/native'
import { styleFn } from 'styled-system'

import { chevronRightIcon } from 'assets/images'

import { getColor, getSpace } from 'services/theme'

import IconUI from 'components/ui/Icon'

export const itemColor = ({ pressed, style }) => {
  if (style === 'destructive') return 'statusNegative'
  return pressed ? 'genericPrimaryActive' : 'genericPrimary'
}

const containerPressedCss: styleFn = ({ pressed }) =>
  pressed &&
  css`
    opacity: 0.5;
  `

type ContainerProps = {
  color: string
  pressed: boolean
}

export const Container = styled.View<ContainerProps>`
  height: 50px;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding: 0 ${getSpace(6)}px;

  ${containerPressedCss}
`

export const Icon = styled(IconUI)`
  position: absolute;
`

export const ChevronIcon = styled(IconUI).attrs((props) => ({
  glyph: chevronRightIcon,
  width: 9,
  height: 16,
  tintColor: getColor('genericControlDisabled')(props),
}))``
