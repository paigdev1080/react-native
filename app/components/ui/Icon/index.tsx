import React from 'react'
import { Source } from 'react-native-fast-image'
import { HeightProps, MarginProps, SizeProps, WidthProps } from 'styled-system'

import { Container } from './styles'

type Props = MarginProps &
  HeightProps &
  WidthProps &
  SizeProps & {
    glyph: number | Source
    tintColor?: string
    third?: boolean // TODO: this does nothing !!
  }

function Icon({ glyph, ...restProps }: Props) {
  return <Container {...restProps} source={glyph} />
}

Icon.defaultProps = {
  tintColor: undefined,
}

export default Icon
