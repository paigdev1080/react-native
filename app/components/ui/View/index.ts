import styled, { css } from 'styled-components/native'
import {
  color,
  ColorProps,
  layout,
  LayoutProps,
  position,
  PositionProps,
  space,
  SpaceProps,
  styleFn,
} from 'styled-system'

import { getColor } from 'services/theme'

export type Props = ColorProps &
  LayoutProps &
  SpaceProps &
  PositionProps & {
    alignCenter?: boolean
    alignEnd?: boolean
    alignStart?: boolean
    borderBottom?: boolean
    borderTop?: boolean
    fullHeight?: boolean
    fullWidth?: boolean
    invisible?: boolean
    justifyCenter?: boolean
    justifyBetween?: boolean
    justifyEnd?: boolean
    noShrink?: boolean
    stretch?: boolean
  }

const alignStartCss: styleFn = ({ alignStart }: Props) =>
  alignStart &&
  css`
    align-items: flex-start;
  `

const alignCenterCss: styleFn = ({ alignCenter }: Props) =>
  alignCenter &&
  css`
    align-items: center;
  `

const alignEndCss: styleFn = ({ alignEnd }: Props) =>
  alignEnd &&
  css`
    align-items: flex-end;
  `

const borderBottomCss: styleFn = ({ borderBottom }: Props) =>
  borderBottom &&
  css`
    border-color: ${getColor('borderLightest')};
    border-bottom-width: 1px;
  `

const borderTopCss: styleFn = ({ borderTop }: Props) =>
  borderTop &&
  css`
    border-color: ${getColor('borderLightest')};
    border-top-width: 1px;
  `

const fullHeightCss: styleFn = ({ fullHeight }: Props) =>
  fullHeight &&
  css`
    height: 100%;
  `

const fullWidthCss: styleFn = ({ fullWidth }: Props) =>
  fullWidth &&
  css`
    width: 100%;
  `

const invisibleCss: styleFn = ({ invisible }: Props) =>
  invisible &&
  css`
    opacity: 0;
  `

const justifyCenterCss: styleFn = ({ justifyCenter }: Props) =>
  justifyCenter &&
  css`
    justify-content: center;
  `

const justifyEndCss: styleFn = ({ justifyEnd }: Props) =>
  justifyEnd &&
  css`
    justify-content: flex-end;
  `

const justifyBetweenCss: styleFn = ({ justifyBetween }: Props) =>
  justifyBetween &&
  css`
    justify-content: space-between;
  `

const noShrinkCss: styleFn = ({ noShrink }: Props) =>
  noShrink &&
  css`
    flex-shrink: 0;
  `

const stretchCss: styleFn = ({ stretch }: Props) =>
  stretch &&
  css`
    flex: 1;
  `

const Element = styled.View<Props>`
  ${color}
  ${layout}
  ${space}

  ${position}

  ${alignCenterCss}
  ${alignEndCss}
  ${alignStartCss}
  ${borderBottomCss}
  ${borderTopCss}
  ${fullHeightCss}
  ${fullWidthCss}
  ${invisibleCss}
  ${justifyCenterCss}
  ${justifyEndCss}
  ${justifyBetweenCss}
  ${noShrinkCss}
  ${stretchCss}
`

const Column = styled(Element)<Props>`
  flex-direction: column;
`

const Row = styled(Element)<Props>`
  flex-direction: row;
`

export { Column, Row }
