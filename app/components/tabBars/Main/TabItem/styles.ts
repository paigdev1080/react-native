import { themeGet } from '@styled-system/theme-get'
import styled, { css, DefaultTheme } from 'styled-components/native'
import { styleFn } from 'styled-system'

import { Text } from 'components/ui'

export function calcIconColor({
  theme,
  focused,
}: {
  theme: DefaultTheme
  focused?: boolean
}): string {
  if (focused) return themeGet('colors.accent')({ theme })
  return themeGet('colors.textClue')({ theme })
}

type LabelProps = {
  focused?: boolean
}

const labelFocusedCss: styleFn = ({ focused }: LabelProps) =>
  focused &&
  css`
    color: ${themeGet('colors.accent')};
  `

export const Label = styled(Text).attrs({
  numberOfLines: 1,
})<LabelProps>`
  font-size: ${themeGet('fontSizes.0')}px;
  font-weight: ${themeGet('fontWeights.1')};
  color: ${themeGet('colors.textClue')};

  ${labelFocusedCss}
`
