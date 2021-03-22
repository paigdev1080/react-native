import React, { useMemo } from 'react'
import FastImage, { ResizeMode, Source } from 'react-native-fast-image'

import { Container, ContainerProps } from './styles'

type Props = ContainerProps & {
  image?: string
  resizeMode?: ResizeMode
  source?: number | Source
}

const Image = ({ image, source, ...restProps }: Props) => {
  const processedSource = useMemo(() => {
    if (source) {
      return source
    }

    if (image) {
      return { uri: image } as Source
    }

    return null
  }, [image, source])

  if (!processedSource) {
    return null
  }

  return <Container {...restProps} source={processedSource} />
}

Image.defaultProps = {
  image: undefined,
  resizeMode: FastImage.resizeMode.cover,
  source: undefined,
}

Image.resizeMode = FastImage.resizeMode

export default Image
