import styled, { css } from 'styled-components/native'
import { styleFn } from 'styled-system'

import { getColor, ThemeProps } from 'services/theme'

import { Text } from 'components/ui'

export const Container = styled.TouchableOpacity`
  flex: 1;
  align-items: center;
  justify-content: center;
`

const titleActiveCss: styleFn = ({ active }) =>
  active &&
  css`
    color: ${getColor('accent')};
  `

export const Title = styled(Text).attrs({
  fontSize: 2,
  semiBold: true,
})<ThemeProps>`
  color: ${getColor('textClue')};

  ${titleActiveCss}
`
