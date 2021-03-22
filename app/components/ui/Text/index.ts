import styled, { css } from 'styled-components/native'
import {
  color,
  ColorProps,
  space,
  SpaceProps,
  styleFn,
  typography,
  TypographyProps,
} from 'styled-system'

import { styles } from 'services/theme'

export type Props = ColorProps &
  SpaceProps &
  TypographyProps & {
    alignCenter?: boolean
    bold?: boolean
    light?: boolean
    secondary?: boolean
    shrink?: boolean
  }

const textShrinkCss: styleFn = ({ shrink }: Props) =>
  shrink &&
  css`
    flex-shrink: 1;
  `

const textAlignCenterCss: styleFn = ({ alignCenter }: Props) =>
  alignCenter &&
  css`
    text-align: center;
  `

const Text = styled.Text<Props>`
  ${color}
  ${space}
  ${typography}
  ${styles.fontFamily}
  ${styles.lineHeight}
  ${textShrinkCss}
  ${textAlignCenterCss}
`

Text.defaultProps = {
  color: 'textPrimary',
  fontSize: 1,
}

export default Text
