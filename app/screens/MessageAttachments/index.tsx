import React, { ElementRef, useCallback, useEffect, useRef, useState } from 'react'
import { FlatList } from 'react-native'
import { useQuery } from '@apollo/client'
import { StackScreenProps } from '@react-navigation/stack'

import every from 'lodash/every'

import { trashBinIcon } from 'assets/images'

import messageQuery from 'graphql/queries/chat/message.graphql'

import { Event } from 'constants/enums'

import { useApp } from 'services/app'
import { deleteAttachment } from 'services/data'
import EventBus from 'services/eventBus'
import t from 'services/i18n'
import { showError } from 'services/toast'

import Utils from 'utils'

import { AttachmentListItem } from 'components/blocks/ListItems'
import { Column, HeaderButton, Icon, PageControl, Row } from 'components/ui'

import PreviewList from './PreviewList'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onAllAttachmentsDeleted?: (message: Api.ChatMessage) => void
}

const INITIAL_ITEM_SIZE = { width: 0, height: 0 }
const CENTER_ROW_HEIGHT = 50
const PREVIEW_ITEM_SIZE = 94

function MessageAttachmentsScreen({ navigation, route, onAllAttachmentsDeleted }: Props) {
  const listRef = useRef<ElementRef<typeof FlatList>>(null)
  const previewListRef = useRef<ElementRef<typeof PreviewList>>(null)
  const currentIndexRef = useRef(0)

  const [itemSize, setItemSize] = useState(INITIAL_ITEM_SIZE)
  const [currentIndex, setCurrentIndex] = useState(0)

  const { viewer } = useApp()

  const { data: messageData } = useQuery(messageQuery, {
    variables: {
      id: route.params?.messageId,
    },
    skip: !route.params?.messageId,
  })
  const attachments: Api.ChatAttachment[] | undefined = messageData?.message?.attachments

  const handleContainerLayout = useCallback(({ nativeEvent }) => {
    setItemSize({
      width: nativeEvent.layout.width ?? 0,
      height: (nativeEvent.layout.height ?? 0) - CENTER_ROW_HEIGHT - PREVIEW_ITEM_SIZE,
    })
  }, [])

  const handleScrollStart = useCallback(() => {
    EventBus.trigger(Event.AttachmentListItemVideoContentStop)
  }, [])

  const handleScroll = useCallback(
    ({ nativeEvent }) => {
      currentIndexRef.current = Math.round(nativeEvent.contentOffset.x / itemSize.width)
    },
    [itemSize],
  )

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

  const handleDeleteAttachment = useCallback(async () => {
    const attachment = attachments?.[currentIndexRef.current]
    if (!attachment) return

    try {
      await deleteAttachment(attachment)
    } catch (error: any) {
      showError({
        title: t('common.toastMessage.error.title'),
        message: Utils.Error.formatMessage(error.message),
      })
    }
  }, [attachments])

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

  useEffect(() => {
    const button =
      !attachments ||
      attachments.length === 0 ||
      !every(attachments, (attachment) => attachment.message.userId === viewer?.id) ? null : (
        <HeaderButton pr={2} onPress={handleDeleteAttachment}>
          <Icon glyph={trashBinIcon} height={18} tintColor="textContrast" width={14} />
        </HeaderButton>
      )

    navigation.setOptions({
      headerRight: () => button,
    })
  }, [attachments, handleDeleteAttachment, navigation, viewer])

  useEffect(() => {
    if (!attachments || attachments.length !== 0 || !messageData?.message) return

    onAllAttachmentsDeleted?.(messageData.message)
  }, [attachments, messageData, onAllAttachmentsDeleted])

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
        onScroll={handleScroll}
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
