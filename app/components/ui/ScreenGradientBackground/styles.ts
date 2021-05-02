import { ViewProps } from 'react-native'
import LinearGradient, { LinearGradientProps } from 'react-native-linear-gradient'
import styled, { css } from 'styled-components/native'
import { position, PositionProps, styleFn } from 'styled-system'

import { getColor, styles } from 'services/theme'

export const Container = styled(LinearGradient).attrs(
  (props) =>
    ({
      colors: [getColor('genericPrimary')(props), getColor('genericPrimaryDark')(props)],
      useAngle: true,
      angle: 315,
      angleCenter: { x: 0.5, y: 0.5 },
      pointerEvents: 'none',
    } as LinearGradientProps),
)`
  ${styles.absoluteFullSize()}
`

type GradientCircleProps = LinearGradientProps &
  ViewProps &
  PositionProps & {
    angle?: number
    size?: number
  }

const gradientCircleSizeCss: styleFn = ({ size }) =>
  size &&
  css`
    width: ${size}px;
    height: ${size}px;
    border-radius: ${size / 2}px;
  `

export const GradientCircle = styled(LinearGradient).attrs((props: GradientCircleProps) => ({
  colors: [`${getColor('background')(props)}01`, getColor('background')(props)],
  useAngle: !!props.angle,
  angle: props.angle ?? 0,
  angleCenter: { x: 0.5, y: 0.5 },
}))<GradientCircleProps>`
  position: absolute;
  opacity: 0.05;

  ${position}
  ${gradientCircleSizeCss}
`
