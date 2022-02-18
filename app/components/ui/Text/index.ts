import { themeGet } from '@styled-system/theme-get'
import styled, { css } from 'styled-components/native'
import {
  color,
  ColorProps,
  space,
  SpaceProps,
  styleFn,
  typography,
  TypographyProps,
  width,
  WidthProps,
} from 'styled-system'

export type Props = ColorProps &
  SpaceProps &
  TypographyProps &
  WidthProps & {
    alignCenter?: boolean
    medium?: boolean
    semiBold?: boolean
    secondary?: boolean
    shrink?: boolean
    stretch?: boolean
    underline?: boolean
  }

const secondaryCss: styleFn = ({ secondary }: Props) =>
  secondary &&
  css`
    font-family: ${themeGet('fonts.secondary')};
  `

const mediumCss: styleFn = ({ medium }: Props) =>
  medium &&
  css`
    font-weight: ${themeGet('fontWeights.1')};
  `

const semiBoldCss: styleFn = ({ semiBold }: Props) =>
  semiBold &&
  css`
    font-weight: ${themeGet('fontWeights.2')};
  `

const alignCenterCss: styleFn = ({ alignCenter }: Props) =>
  alignCenter &&
  css`
    text-align: center;
  `

const shrinkCss: styleFn = ({ shrink }: Props) =>
  shrink &&
  css`
    flex-shrink: 1;
  `

const stretchCss: styleFn = ({ stretch }: Props) =>
  stretch &&
  css`
    flex: 1;
  `

const underlineCss: styleFn = ({ underline }: Props) =>
  underline &&
  css`
    text-decoration-line: underline;
  `

const Text = styled.Text<Props>`
  ${color}
  ${space}
  ${typography}
  ${width}

  ${alignCenterCss}
  ${mediumCss}
  ${secondaryCss}
  ${semiBoldCss}
  ${shrinkCss}
  ${stretchCss}
  ${underlineCss}
`

Text.defaultProps = {
  color: 'text',
  fontFamily: 'primary',
  fontSize: 1,
  fontWeight: 0,
  allowFontScaling: false,
}

export default Text
