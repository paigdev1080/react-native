import React from 'react'

import { Row, Text } from 'components/ui'

type Props = {
  title: string
}

function SectionItem({ title }: Props) {
  return (
    <Row backgroundColor="list.section.container.bg" px={5} alignCenter stretch>
      <Text color="list.section.text.color" numberOfLines={1} bold>
        {title}
      </Text>
    </Row>
  )
}

export default SectionItem
