import React from 'react'
import { pick } from '@styled-system/props'

import { Item } from 'services/giphy'

import { Image } from 'components/ui'

import { Container, ContainerProps } from './styles'

type Props = ContainerProps & {
  item?: Item
  onPress?: () => void
}

function GifSearchListItem({ item, size, onPress, ...rest }: Props) {
  return (
    <Container {...pick(rest)} size={size} onPress={onPress}>
      <Image size={size} source={{ uri: item?.urlMedium }} />
    </Container>
  )
}

export default GifSearchListItem
