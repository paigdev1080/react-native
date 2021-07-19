import React, { ElementRef, forwardRef, useCallback, useImperativeHandle, useRef } from 'react'
import { FlatList } from 'react-native'
import { pick } from '@styled-system/props'

import { AttachmentListItem } from 'components/blocks/ListItems'

import { ItemSeparator, List, ListProps } from './styles'

type Props = ListProps & {
  attachments?: Api.ChatAttachment[]
  itemSize?: number
  onItemPress?: (index: number) => void
}

type Ref = {
  scrollToIndex: (index) => void
}

const MessageAttachmentsScreenPreviewList = forwardRef<Ref, Props>(
  ({ attachments, itemSize, onItemPress, ...rest }: Props, ref) => {
    const listRef = useRef<ElementRef<typeof FlatList>>(null)

    const handleItemPress = useCallback(
      (index) => () => {
        listRef.current?.scrollToIndex({ index, viewPosition: 0.5 })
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

    useImperativeHandle(
      ref,
      () => ({
        scrollToIndex: (index) => {
          listRef.current?.scrollToIndex({ index, viewPosition: 0.5 })
        },
      }),
      [],
    )

    return (
      <List
        {...pick(rest)}
        ItemSeparatorComponent={ItemSeparator}
        data={attachments}
        ref={listRef}
        renderItem={renderItem}
        horizontal
      />
    )
  },
)

export default MessageAttachmentsScreenPreviewList
