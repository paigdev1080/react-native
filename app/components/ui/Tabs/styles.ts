import styled, { css } from 'styled-components/native'
import { PaddingProps, styleFn } from 'styled-system'

import { getColor } from 'services/theme'

type ContainerProps = PaddingProps & {
  stretch?: boolean
}

const containerStretchCss: styleFn = ({ stretch }) =>
  stretch &&
  css`
    flex: 1;
  `

export const Container = styled.View<ContainerProps>`
  flex-direction: row;
  flex-shrink: 1;
  height: 48px;
  border-radius: 24px;
  border-width: 1px;
  border-color: ${getColor('borderLight')};

  ${containerStretchCss}
`

export const TabsItemSeparator = styled.View`
  width: 1px;
  height: 24px;
  background-color: ${getColor('borderLight')};
`
