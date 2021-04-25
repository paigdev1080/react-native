import React from 'react'

import { Row, Text } from 'components/ui'

type Props = {
  label: string
}

function SectionItem({ label }: Props) {
  return (
    <Row backgroundColor="backgroundSection" px={5} alignCenter stretch>
      <Text color="textSection" numberOfLines={1} bold>
        {label}
      </Text>
    </Row>
  )
}

export default SectionItem
