import styled, { DefaultTheme } from 'styled-components/native'

import { FontFamilyProps, mapToTheme, styles } from 'services/theme'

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

type ContainerProps = {
  active: boolean
  as: any
}

export const Container = styled.View<ContainerProps>`
  position: absolute;
  top: 0;
  left: -100%;
  width: 200%;
  padding-left: 50%;
  flex-direction: row;
`

type TextProps = FontFamilyProps & {
  active: boolean
}

export const Text = styled.Text.attrs({
  numberOfLines: 1,
})<TextProps>`
  flex: 1;
  text-align: left;
  text-align-vertical: top;
  include-font-padding: false;
  color: ${mapToTheme('components.textInput.label.color')};
  font-size: ${mapToTheme('components.textInput.label.fontSize')};

  ${styles.fontFamily}
`
