import styled, { css } from 'styled-components/native'
import {
  margin,
  MarginProps,
  padding,
  PaddingProps,
  styleFn,
  width,
  WidthProps,
} from 'styled-system'

import { mapToTheme, ThemeProps } from 'services/theme'

import { Text } from 'components/ui'

export type ContainerProps = PaddingProps & WidthProps & MarginProps

const containerStretchCss: styleFn = ({ stretch }) =>
  stretch &&
  css`
    flex: 1;
  `

const titleDisabledCss: styleFn = ({ disabled }) =>
  disabled &&
  css`
    color: ${mapToTheme('components.mainButton.disabled.title.color')};
  `

const containerDisabledCss: styleFn = ({ disabled }) =>
  disabled &&
  css`
    background-color: ${mapToTheme('components.mainButton.disabled.container.backgroundColor')};
  `

export const Container = styled.TouchableOpacity.attrs({ activeOpacity: 0.7 })<
  ContainerProps & ThemeProps
>`
  background-color: ${mapToTheme('components.mainButton.container.backgroundColor')};
  height: ${mapToTheme('components.mainButton.container.height')};
  justify-content: center;
  align-items: center;
  border-radius: 8px;

  ${padding}
  ${margin}
  ${width}
  ${containerStretchCss}
  ${containerDisabledCss}
`

export const Title = styled(Text).attrs((props: ThemeProps) => ({
  medium: props.secondary,
  semiBold: props.primary,
}))`
  font-size: ${mapToTheme('components.mainButton.title.fontSize')};
  ${titleDisabledCss}
`
