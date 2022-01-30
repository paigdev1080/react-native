import React from 'react'
import { Source } from 'react-native-fast-image'
import {
  HeightProps,
  MarginProps,
  position,
  PositionProps,
  SizeProps,
  WidthProps,
} from 'styled-system'

import { Container } from './styles'

type Props = MarginProps &
  HeightProps &
  WidthProps &
  SizeProps &
  PositionProps & {
    glyph: number | Source
    tintColor?: string
    third: boolean
  }

const Icon = ({ glyph, ...restProps }: Partial<Props>) => (
  <Container {...restProps} source={glyph} />
)

Icon.defaultProps = {
  tintColor: undefined,
}

export default Icon
