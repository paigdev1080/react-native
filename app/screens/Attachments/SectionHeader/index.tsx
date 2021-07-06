import React from 'react'

import { Row, Text } from 'components/ui'

type Props = {
  title?: string
}

function AttachmentsScreenSectionHeader({ title }: Props) {
  return (
    <Row backgroundColor="background" height={50} pt={5}>
      <Text numberOfLines={1} semiBold>
        {title}
      </Text>
    </Row>
  )
}

export default AttachmentsScreenSectionHeader
