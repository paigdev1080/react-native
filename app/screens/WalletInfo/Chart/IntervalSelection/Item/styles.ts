import styled, { css } from 'styled-components/native'
import { styleFn } from 'styled-system'

import { getColor, mapToTheme, ThemeProps } from 'services/theme'

import { Text } from 'components/ui'

type SelectedProps = {
  selected?: boolean
}

export const Container = styled.TouchableOpacity.attrs({ activeOpacity: 0.7 })`
  width: 32px;
  height: 40px;
  padding: 10px 0;
`

export const Content = styled.View<SelectedProps & ThemeProps>`
  flex: 1;
  align-items: center;
  justify-content: center;
  background-color: ${mapToTheme(
    'colors.screen.walletInfo.chart.intervalSelection.backgroundColor',
  )};
  border-radius: 6px;
`

const titleSelectedCss: styleFn = ({ selected }) =>
  selected &&
  css`
    color: ${getColor('textContrast')};
  `

export const Title = styled(Text).attrs({
  fontSize: 0,
  medium: true,
})<SelectedProps>`
  ${titleSelectedCss}
`
