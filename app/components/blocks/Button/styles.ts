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
`

export const Title = styled(Text).attrs((props: ThemeProps) => ({
  medium: props.secondary,
  semiBold: props.primary,
}))`
  font-size: ${mapToTheme('components.mainButton.title.fontSize')};
`
