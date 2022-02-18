import { themeGet } from '@styled-system/theme-get'
import styled, { DefaultTheme } from 'styled-components/native'

import { mapToTheme, ThemeProps } from 'services/theme'

export const getContainerAnimatedValues = (theme: DefaultTheme) => ({
  translateY: mapToTheme('components.textInput.labelContainer.translateY')({ theme }),
  translateYActive: mapToTheme('components.textInput.active.labelContainer.translateY')({
    theme,
  }),
  scale: mapToTheme('components.textInput.labelContainer.scale')({ theme }),
  scaleActive: mapToTheme('components.textInput.active.labelContainer.scale')({
    theme,
  }),
})

type ContainerProps = ThemeProps & {
  active: boolean
  as: any
}

export const Container = styled.View<ContainerProps>`
  position: absolute;
  top: ${mapToTheme('components.textInput.labelContainer.top')};
  left: -100%;
  width: 200%;
  padding-left: 50%;
  flex-direction: row;
`

type TextProps = ThemeProps & {
  active: boolean
}

export const Text = styled.Text.attrs({
  numberOfLines: 1,
})<TextProps>`
  text-align: left;
  text-align-vertical: top;
  padding: 0 2px;
  include-font-padding: false;
  background-color: ${mapToTheme('components.textInput.label.backgroundColor')};
  color: ${mapToTheme('components.textInput.label.color')};
  font-size: ${mapToTheme('components.textInput.label.fontSize')};
  font-family: ${themeGet('fonts.primary')};
  font-weight: ${themeGet('fontWeights.0')};
`
