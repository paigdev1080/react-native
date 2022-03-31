import React from 'react'

import { Column, Text } from 'components/ui'

// TODO: localize
function ChannelAttachmentListEmptyComponent() {
  return (
    <Column height="120px" alignCenter justifyCenter>
      <Text semiBold>No Attachments</Text>
    </Column>
  )
}

export default ChannelAttachmentListEmptyComponent
