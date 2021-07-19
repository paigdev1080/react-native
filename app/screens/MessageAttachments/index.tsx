import React, { ElementRef, useCallback, useRef, useState } from 'react'
import { FlatList } from 'react-native'
import { useQuery } from '@apollo/client'
import { StackScreenProps } from '@react-navigation/stack'

import messageQuery from 'graphql/queries/chat/message.graphql'

import { Event } from 'constants/enums'

import EventBus from 'services/eventBus'

import { AttachmentListItem } from 'components/blocks/ListItems'
import { Column, PageControl, Row } from 'components/ui'

import PreviewList from './PreviewList'

type Props = StackScreenProps<Record<string, any | undefined>, string>

const INITIAL_ITEM_SIZE = { width: 0, height: 0 }
const CENTER_ROW_HEIGHT = 50
const PREVIEW_ITEM_SIZE = 94

function MessageAttachmentsScreen({ route }: Props) {
  const listRef = useRef<ElementRef<typeof FlatList>>(null)
  const previewListRef = useRef<ElementRef<typeof PreviewList>>(null)

  const [itemSize, setItemSize] = useState(INITIAL_ITEM_SIZE)
  const [currentIndex, setCurrentIndex] = useState(0)

  const { data: messageData } = useQuery(messageQuery, {
    variables: {
      id: route.params?.messageId,
    },
    skip: !route.params?.messageId,
  })
  const attachments = messageData?.message?.attachments

  const handleContainerLayout = useCallback(({ nativeEvent }) => {
    setItemSize({
      width: nativeEvent.layout.width ?? 0,
      height: (nativeEvent.layout.height ?? 0) - CENTER_ROW_HEIGHT - PREVIEW_ITEM_SIZE,
    })
  }, [])

  const handleScrollStart = useCallback(() => {
    EventBus.trigger(Event.AttachmentListItemVideoContentStop)
  }, [])

  const handleScrollEnd = useCallback(
    ({ nativeEvent }) => {
      const index = Math.floor(nativeEvent.contentOffset.x / itemSize.width)
      previewListRef.current?.scrollToIndex(index)
      setCurrentIndex(index)
    },
    [itemSize],
  )

  const handlePreviewListItemPress = useCallback((index) => {
    listRef.current?.scrollToIndex({ index, viewPosition: 0.5 })
  }, [])

  const renderItem = useCallback(
    ({ item }) => (
      <AttachmentListItem
        attachment={item}
        dimensions={itemSize}
        video={{ controls: true }}
        disabled
      />
    ),
    [itemSize],
  )

  return (
    <Column mb={6} justifyCenter stretch onLayout={handleContainerLayout}>
      <FlatList
        data={attachments}
        ref={listRef}
        renderItem={renderItem}
        showsHorizontalScrollIndicator={false}
        horizontal
        pagingEnabled
        onMomentumScrollEnd={handleScrollEnd}
        onScrollBeginDrag={handleScrollStart}
      />
      <Row height={CENTER_ROW_HEIGHT} alignCenter justifyCenter>
        <PageControl activeIndex={currentIndex} count={attachments?.length} />
      </Row>
      <PreviewList
        attachments={attachments}
        itemSize={PREVIEW_ITEM_SIZE}
        px={5}
        ref={previewListRef}
        onItemPress={handlePreviewListItemPress}
      />
    </Column>
  )
}

export default MessageAttachmentsScreen
