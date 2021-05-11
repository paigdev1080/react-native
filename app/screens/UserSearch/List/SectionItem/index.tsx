import React from 'react'

import { Row, Text } from 'components/ui'

type Props = {
  label: string
}

function SectionItem({ label }: Props) {
  return (
    <Row backgroundColor="list.section.container.bg" px={5} alignCenter stretch>
      <Text color="list.section.text.color" numberOfLines={1} bold>
        {label}
      </Text>
    </Row>
  )
}

export default SectionItem
