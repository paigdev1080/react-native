import React, { useCallback, useMemo, useState } from 'react'
import { useQuery } from '@apollo/client'
import { pick } from '@styled-system/props'

import slice from 'lodash/slice'

import attachmentsQuery from 'graphql/queries/chat/attachments.graphql'

import { ChatAttachmentKind } from 'constants/enums'

import AttachmentModal from 'components/blocks/AttachmentModal'
import { AttachmentListItem } from 'components/blocks/ListItems'

import Footer from './Footer'
import { ITEM_SIZE, ItemSeparator, List, ListProps } from './styles'

type Props = ListProps & {
  itemsCount?: number
  channelId?: string
  onViewMore?: () => void
}

function AttachmentsPreview({ channelId, itemsCount, onViewMore, ...rest }: Props) {
  const [modalAttachment, setModalAttachment] = useState<Api.ChatAttachment | undefined>(undefined)

  const { data } = useQuery(attachmentsQuery, {
    variables: {
      channelId,
      limit: itemsCount,
      kinds: [
        ChatAttachmentKind.Animation,
        ChatAttachmentKind.Image,
        ChatAttachmentKind.Link,
        ChatAttachmentKind.Video,
      ],
    },
    skip: !channelId,
    fetchPolicy: 'cache-and-network',
  })

  const processedData = useMemo(() => {
    if (!itemsCount) return undefined

    const count = data?.attachments?.totalCount ?? 0
    const hasMore = count > itemsCount
    const presentCount = itemsCount - (hasMore ? 1 : 0)

    return {
      list: slice(data?.attachments?.rows ?? [], 0, presentCount),
      hasMore,
      moreCount: count - presentCount,
    }
  }, [data, itemsCount])

  const renderItem = useCallback(
    ({ item }) => (
      <AttachmentListItem
        attachment={item}
        dimensions={{ size: ITEM_SIZE }}
        rounded
        onPress={() => {
          setModalAttachment(item)
        }}
      />
    ),
    [],
  )
  const renderFooter = useCallback(
    () =>
      processedData?.hasMore ? (
        <Footer count={processedData?.moreCount} ml={3} size={ITEM_SIZE} onPress={onViewMore} />
      ) : null,
    [processedData, onViewMore],
  )

  return (
    <>
      <List
        {...pick(rest)}
        ItemSeparatorComponent={ItemSeparator}
        ListFooterComponent={renderFooter}
        data={processedData?.list}
        renderItem={renderItem}
      />
      <AttachmentModal
        attachment={modalAttachment}
        visible={!!modalAttachment}
        onHide={() => {
          setModalAttachment(undefined)
        }}
      />
    </>
  )
}

AttachmentsPreview.defaultProps = {
  itemsCount: 5,
  onViewMore: undefined,
}

export default AttachmentsPreview
