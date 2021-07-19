import React, { useCallback } from 'react'
import { pick } from '@styled-system/props'

import { AttachmentListItem } from 'components/blocks/ListItems'

import { ItemSeparator, List, ListProps } from './styles'

type Props = ListProps & {
  attachments?: Api.ChatAttachment[]
  itemSize?: number
  onItemPress?: (index: number) => void
}

function MessageAttachmentsScreenPreviewList({
  attachments,
  itemSize,
  onItemPress,
  ...rest
}: Props) {
  const handleItemPress = useCallback(
    (index) => () => {
      // TODO: add scroll
      onItemPress?.(index)
    },
    [onItemPress],
  )

  const renderItem = useCallback(
    ({ index, item }) => (
      <AttachmentListItem
        attachment={item}
        dimensions={{ size: itemSize }}
        rounded
        onPress={handleItemPress(index)}
      />
    ),
    [handleItemPress, itemSize],
  )

  return (
    <List
      {...pick(rest)}
      ItemSeparatorComponent={ItemSeparator}
      data={attachments}
      renderItem={renderItem}
      horizontal
    />
  )
}

export default MessageAttachmentsScreenPreviewList
