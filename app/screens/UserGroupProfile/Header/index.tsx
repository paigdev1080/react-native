import React from 'react'

import { UserImage } from 'components/blocks'
import { Column, Row } from 'components/new/ui'
import { Text } from 'components/ui'

type Props = {
  image?: string
  name?: string
  subtitle?: string
}

function Header({ image, name, subtitle }: Props) {
  return (
    <Row bg="primary" height="74px" px={5} alignCenter>
      <UserImage image={image} size={50} />

      <Column pl={4} py={5} justifyAround stretch>
        <Text fontSize={2} lineHeight={2} numberOfLines={1} semiBold>
          {name}
        </Text>
        <Text color="textSecondary" fontSize={1} lineHeight={1} pt={1}>
          {subtitle}
        </Text>
      </Column>
    </Row>
  )
}

export default Header
