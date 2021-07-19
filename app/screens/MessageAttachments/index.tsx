import React, { useCallback, useState } from 'react'
import { FlatList } from 'react-native'
import { useQuery } from '@apollo/client'
import { StackScreenProps } from '@react-navigation/stack'

import messageQuery from 'graphql/queries/chat/message.graphql'

import { AttachmentListItem } from 'components/blocks/ListItems'
import { Column, Row } from 'components/ui'

import PreviewList from './PreviewList'

type Props = StackScreenProps<Record<string, any | undefined>, string>

const INITIAL_ITEM_SIZE = { width: 0, height: 0 }
const CENTER_ROW_HEIGHT = 50
const PREVIEW_ITEM_SIZE = 94

function MessageAttachmentsScreen({ route }: Props) {
  const [itemSize, setItemSize] = useState(INITIAL_ITEM_SIZE)

  const { data: messageData } = useQuery(messageQuery, {
    variables: {
      id: route.params?.messageId,
    },
    skip: !route.params?.messageId,
  })

  const handleContainerLayout = useCallback(({ nativeEvent }) => {
    setItemSize({
      width: nativeEvent.layout.width ?? 0,
      height: nativeEvent.layout.height ?? 0,
    })
  }, [])

  const renderItem = useCallback(
    ({ item }) => <AttachmentListItem attachment={item} dimensions={itemSize} disabled />,
    [itemSize],
  )

  return (
    <Column stretch onLayout={handleContainerLayout}>
      <FlatList
        data={messageData?.message?.attachments}
        renderItem={renderItem}
        showsHorizontalScrollIndicator={false}
        horizontal
        pagingEnabled
      />
      <Row height={CENTER_ROW_HEIGHT} />
      <PreviewList
        attachments={messageData?.message?.attachments}
        itemSize={PREVIEW_ITEM_SIZE}
        px={5}
      />
    </Column>
  )
}

export default MessageAttachmentsScreen
