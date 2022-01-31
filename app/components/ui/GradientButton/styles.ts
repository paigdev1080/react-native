import LinearGradient, { LinearGradientProps } from 'react-native-linear-gradient'
import styled, { css } from 'styled-components/native'
import { mapToTheme } from 'styled-map'
import { margin, MarginProps, styleFn } from 'styled-system'

import { ThemeProps } from 'services/theme'

export const CONTAINER_ACTIVE_OPACITY = 0.7

type ContainerProps = MarginProps & {
  opacity?: number
}

const containerOpacityCss: styleFn = ({ opacity }) =>
  opacity &&
  css`
    opacity: ${opacity};
  `

export const Container = styled.View<ContainerProps>`
  ${margin}
  ${containerOpacityCss}
`

type ContentProps = LinearGradientProps & {
  secondary: boolean
  third: boolean
  small: boolean
  square: boolean
  disabled: boolean
}

const contentSmallCss: styleFn = ({ small }) =>
  small &&
  css`
    width: ${mapToTheme('components.gradientButton.small.content.width')};
    border-radius: ${mapToTheme('components.gradientButton.small.content.borderRadius')};
  `

export const Content = styled(LinearGradient).attrs((props: ContentProps) => ({
  colors: mapToTheme('components.gradientButton.content.colors')(props)(props),
  useAngle: true,
  angle: 315,
  angleCenter: { x: 0.5, y: 0.5 },
}))<ContentProps>`
  align-items: center;
  justify-content: center;
  width: ${mapToTheme('components.gradientButton.content.width')};
  aspect-ratio: 1;
  border-radius: ${mapToTheme('components.gradientButton.content.borderRadius')};

  ${contentSmallCss}
`

type IconTintProps = ThemeProps & {
  disabled?: boolean
}

export const iconTintColor = (props: IconTintProps) => {
  const result = mapToTheme('components.gradientButton.icon.tintColor')(props)(props)

  // if (props.outline) result = mapToTheme('components.button.outline.icon.tintColor')(props)
  // if (props.pressed) result = mapToTheme('components.button.pressed.icon.tintColor')(props)
  // if (props.outline && props.disabled)
  //   result = mapToTheme('components.button.outlineDisabled.icon.tintColor')(props)

  return result
}
