import styled, { css } from 'styled-components/native'
import { styleFn } from 'styled-system'

import { getColor, ThemeProps } from 'services/theme'

export const IndicatorRow = styled.View``

type IndicatorProps = ThemeProps & {
  height?: number
  width?: number
}

const indicatorParamsCss: styleFn = ({ height, width }) =>
  css`
    width: ${width}px;
    height: ${height}px;
  `

export const IndicatorLine = styled.View<IndicatorProps>`
  background-color: ${getColor('accent')};

  ${indicatorParamsCss}
`
