import styled, { css } from 'styled-components/native'
import { styleFn } from 'styled-system'

import { mapToTheme, ThemeProps } from 'services/theme'

type IndicatorRowProps = {
  height?: number
}

const indicatorRowHeightCss: styleFn = ({ height }) =>
  height &&
  css`
    height: ${height}px;
  `

export const IndicatorRow = styled.View<IndicatorRowProps>`
  position: absolute;
  width: 100%;
  bottom: 0;
  left: 0;

  ${indicatorRowHeightCss}
`

type IndicatorProps = ThemeProps & {
  count?: number
  index?: number
}

const indicatorParamsCss: styleFn = ({ count, index }) =>
  count &&
  css`
    width: ${100 / count}%;
    left: ${(100 / count) * (index ?? 0)}%;
  `

export const Indicator = styled.View<IndicatorProps>`
  position: absolute;
  top: 0;
  bottom: 0;
  background-color: ${mapToTheme('components.sectionControl.indicatorColor')};

  ${indicatorParamsCss}
`
