import styled, { css } from 'styled-components/native'
import {
  color,
  ColorProps,
  fontSize,
  opacity,
  OpacityProps,
  space,
  SpaceProps,
  styleFn,
  TypographyProps,
} from 'styled-system'

import { styles } from 'services/theme'

export type Props = ColorProps &
  SpaceProps &
  TypographyProps &
  OpacityProps & {
    alignCenter?: boolean
    bold?: boolean
    light?: boolean
    secondary?: boolean
    semiBold?: boolean
    shrink?: boolean
    stretch?: boolean
  }

const textShrinkCss: styleFn = ({ shrink }: Props) =>
  shrink &&
  css`
    flex-shrink: 1;
  `

const textStretchCss: styleFn = ({ stretch }: Props) =>
  stretch &&
  css`
    flex: 1;
  `

const textAlignCenterCss: styleFn = ({ alignCenter }: Props) =>
  alignCenter &&
  css`
    text-align: center;
  `

const Text = styled.Text<Props>`
  ${color}
  ${space}
  ${fontSize}
  ${styles.fontFamily}
  ${styles.lineHeight}
  ${textShrinkCss}
  ${textStretchCss}
  ${textAlignCenterCss}
`

Text.defaultProps = {
  color: 'textPrimary',
  fontSize: 1,
}

export default Text
