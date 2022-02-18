import React, { memo } from 'react'

import { Text } from 'components/ui'

import { Container } from './styles'

type Props = {
  title: string
}

function SectionItem({ title }: Props) {
  return (
    <Container pl={5} pt={4}>
      <Text color="list.item.letter.color" numberOfLines={1} semiBold>
        {title}
      </Text>
    </Container>
  )
}

export default memo(SectionItem)
