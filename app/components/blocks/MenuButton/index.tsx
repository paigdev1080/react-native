import React, { memo } from 'react'
import { Source } from 'react-native-fast-image'

import { Icon, Row, Text } from 'components/ui'

import { Container } from './styles'

type Props = {
  text?: string
  image?: number | Source
  onPress?: () => void
}

function MenuButton({ text, image, onPress }: Props) {
  return (
    <Container onPress={onPress}>
      <Row>
        {image && <Icon glyph={image} size={18} />}
        <Text fontSize={2} ml={image ? 4 : 0} semiBold>
          {text}
        </Text>
      </Row>
    </Container>
  )
}

export default memo(MenuButton)
