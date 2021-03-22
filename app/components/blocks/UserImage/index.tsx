import { pick } from '@styled-system/props'
import React from 'react'

import { useApp } from 'services/app'

import { Container, FallbackIcon, Image } from './styles'

type Props = {
  image?: string
  size?: number
}

function UserImage({ image, size, ...restProps }: Props) {
  const { darkMode } = useApp()

  return (
    <Container {...pick(restProps)} noImage={!image} size={size}>
      {image ? <Image image={image} /> : <FallbackIcon darkMode={darkMode} />}
    </Container>
  )
}

UserImage.defaultProps = {
  image: undefined,
  size: undefined,
}

export default UserImage
