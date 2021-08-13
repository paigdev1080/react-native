import React, { useCallback, useMemo, useState } from 'react'
import { FlatList } from 'react-native'

import { useApp } from 'services/app'

import { AttachmentListItem } from 'components/blocks/ListItems'
import { Column } from 'components/ui'

import { INTER_ITEM_OFFSET, ItemSeparator } from './styles'

type Props = {
  items?: Api.ChatAttachment[]
  numColumns?: number
  selectedIds?: Set<string>
  selecting?: boolean
  onPress?: (attachment: Api.ChatAttachment) => void
}

function AttachmentsScreenGridSection({
  items,
  numColumns,
  selectedIds,
  selecting,
  onPress,
}: Props) {
  const [itemSize, setItemSize] = useState(0)

  const { viewer } = useApp()

  const handleLayout = useCallback(
    ({ nativeEvent }) => {
      if (!numColumns) return

      setItemSize((nativeEvent.layout.width - (numColumns - 1) * INTER_ITEM_OFFSET) / numColumns)
    },
    [numColumns],
  )

  const containerHeight = useMemo(() => {
    if (!numColumns) return 0

    const rows = Math.ceil((items?.length ?? 0) / numColumns)
    return rows * itemSize + (rows - 1) * INTER_ITEM_OFFSET
  }, [items, itemSize, numColumns])

  const renderItem = useCallback(
    ({ index, item }) => (
      <AttachmentListItem
        attachment={item}
        dimensions={{ size: itemSize }}
        ml={index % 3 === 0 ? 0 : `${INTER_ITEM_OFFSET}px`}
        selected={selectedIds?.has(item.id)}
        selecting={selecting && item.message.userId === viewer?.id}
        onPress={() => {
          onPress?.(item)
        }}
      />
    ),
    [itemSize, selectedIds, selecting, viewer, onPress],
  )

  return (
    <Column height={containerHeight} onLayout={handleLayout}>
      <FlatList
        ItemSeparatorComponent={ItemSeparator}
        data={items}
        numColumns={numColumns}
        renderItem={renderItem}
        scrollEnabled={false}
      />
    </Column>
  )
}

AttachmentsScreenGridSection.defaultProps = {
  numColumns: 3,
}

export default AttachmentsScreenGridSection
