import React, { useCallback, useMemo } from 'react'
import { useQuery } from '@apollo/client'
import { pick } from '@styled-system/props'

import attachmentsQuery from 'graphql/queries/chat/attachments.graphql'

import { ChatAttachmentKind } from 'constants/enums'

import { AttachmentListItem } from 'components/blocks/ListItems'

import Footer from './Footer'
import { ITEM_SIZE, ItemSeparator, List, ListProps } from './styles'

type Props = ListProps & {
  itemsCount?: number
  channelId?: string
  onViewMore?: () => void
}

// TODO: add item press
function AttachmentsPreview({ channelId, itemsCount, onViewMore, ...rest }: Props) {
  const { data } = useQuery(attachmentsQuery, {
    variables: { channelId, first: itemsCount, kind: ChatAttachmentKind.Image },
    skip: !channelId,
    fetchPolicy: 'cache-and-network',
  })

  const listData = useMemo(() => data?.attachments?.entities ?? [], [data])

  const renderItem = useCallback(
    ({ item }) => <AttachmentListItem attachment={item} dimensions={{ size: ITEM_SIZE }} rounded />,
    [],
  )
  const renderFooter = useCallback(() => {
    // TODO: add conditions based on total count
    if (!listData.length) return null

    return <Footer count={15} ml={3} size={ITEM_SIZE} onPress={onViewMore} />
  }, [listData, onViewMore])

  return (
    <List
      {...pick(rest)}
      ItemSeparatorComponent={ItemSeparator}
      ListFooterComponent={renderFooter}
      data={listData}
      renderItem={renderItem}
    />
  )
}

AttachmentsPreview.defaultProps = {
  itemsCount: 4,
  onViewMore: undefined,
}

export default AttachmentsPreview
