import React from 'react'
import { Source } from 'react-native-fast-image'

import { Container, ContainerProps } from './styles'

type Props = ContainerProps & {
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
