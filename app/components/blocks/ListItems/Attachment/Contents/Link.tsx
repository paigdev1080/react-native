import React from 'react'

import { Column, ListItemCheckbox, Row, Text } from 'components/ui'

import { LinkPreviewImage, Styles } from './styles'

function AttachmentListItemLinkContent({
  attachment,
  selected,
  selecting,
}: AttachmentListItemContentProps) {
  return (
    <Row>
      {selecting && (
        <Column pt={5} width={36} alignCenter>
          <ListItemCheckbox inactiveBorderColor="genericControlPaleSecondary" selected={selected} />
        </Column>
      )}
      <LinkPreviewImage source={{ uri: attachment?.content?.imageUrl }} />
      <Column ml={4} style={Styles.linkContent}>
        <Text numberOfLines={1} semiBold>
          {attachment?.content?.title}
        </Text>
        <Text color="textSecondary" mt={1}>
          {attachment?.content?.description}
        </Text>
        <Text color="genericControlSecondary" mt={2}>
          {attachment?.content?.url}
        </Text>
      </Column>
    </Row>
  )
}

export default AttachmentListItemLinkContent
