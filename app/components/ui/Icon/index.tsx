import React from 'react'
import { Source } from 'react-native-fast-image'
import { MarginProps, SizeProps } from 'styled-system'

import { Container } from './styles'

type Props = MarginProps &
  SizeProps & {
    glyph: number | Source
    size?: number
    tintColor?: string
  }

const Icon = ({ glyph, ...restProps }: Props) => <Container {...restProps} source={glyph} />

Icon.defaultProps = {
  size: undefined,
  tintColor: undefined,
}

export default Icon
