import React from 'react'

import Utils from 'utils'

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
      {!!attachment?.content?.imageUrl && (
        <LinkPreviewImage mr={4} source={{ uri: attachment?.content?.imageUrl }} />
      )}
      <Column style={Styles.linkContent}>
        {!!attachment?.content?.title && (
          <Text numberOfLines={1} semiBold>
            {attachment?.content?.title}
          </Text>
        )}
        {!!attachment?.content?.description && (
          <Text color="textSecondary" mt={attachment?.content?.title ? 1 : 0}>
            {attachment?.content?.description}
          </Text>
        )}
        <Text
          color="genericControlSecondary"
          mt={attachment?.content?.title || attachment?.content?.description ? 2 : 0}
        >
          {Utils.String.fixUrl(attachment?.content?.url)}
        </Text>
      </Column>
    </Row>
  )
}

export default AttachmentListItemLinkContent
