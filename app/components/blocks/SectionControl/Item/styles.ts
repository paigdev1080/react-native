import styled, { css } from 'styled-components/native'
import { styleFn } from 'styled-system'

import { mapToTheme, ThemeProps } from 'services/theme'

import { Text } from 'components/ui'

export const Container = styled.TouchableOpacity.attrs({
  activeOpacity: 0.7,
})`
  flex: 1;
  align-items: center;
  justify-content: center;
`

const titleActiveCss: styleFn = ({ active }) =>
  active &&
  css`
    color: ${mapToTheme('components.sectionControl.title.color.active')};
  `

export const Title = styled(Text).attrs({
  fontSize: 2,
  semiBold: true,
})<ThemeProps>`
  color: ${mapToTheme('components.sectionControl.title.color.default')};

  ${titleActiveCss}
`
