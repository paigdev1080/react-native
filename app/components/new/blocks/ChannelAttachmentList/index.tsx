import React, { useCallback, useMemo, useState } from 'react'
import { useQuery } from '@apollo/client'
import { MarginProps, PaddingProps } from 'styled-system'
import { v4 } from 'uuid'

import chatAttachmentsQuery from 'graphql/queries/chat/attachments.graphql'

import { ChatAttachmentKind } from 'constants/enums'

import { AttachmentModal } from 'components/blocks'
// import { LightSectionControl } from 'components/blocks'
import { Column, FlatList } from 'components/ui'

import ListEmptyComponent from './Empty'
import { MediaItem } from './Items'
import { GRID_COLUMNS, GRID_ITEM_OFFSET, GridItemSeparator } from './styles'

type Props = MarginProps &
  PaddingProps & {
    channelId?: string
    onItemPress?: (attachment: Api.ChatAttachment) => void
  }

enum Section {
  Media = 1,
  Links,
}
// const SECTIONS = [
//   { label: 'Media', value: Section.Media },
//   { label: 'Links', value: Section.Links },
// ]
const ATTACHMENT_KINDS = {
  [Section.Media]: [
    ChatAttachmentKind.Image,
    ChatAttachmentKind.Video,
    ChatAttachmentKind.Animation,
  ],
  [Section.Links]: [ChatAttachmentKind.Link],
}

// TODO: put section selection back
// TODO: extract attachment modal
function ChannelAttachmentList({ channelId, onItemPress, ...rest }: Props) {
  const [gridItemSize, setGridItemSize] = useState(0)
  const [currentSection] = useState(Section.Media)
  const [modalAttachment, setModalAttachment] = useState<Api.ChatAttachment | undefined>(undefined)

  const listProps = useMemo(() => {
    const shouldDisplayGrid = currentSection !== Section.Links

    return {
      key: v4(),
      numColumns: shouldDisplayGrid ? GRID_COLUMNS : 1,
      ItemSeparatorComponent: shouldDisplayGrid ? GridItemSeparator : null,
    }
  }, [currentSection])

  const { data, loading } = useQuery(chatAttachmentsQuery, {
    variables: {
      channelId,
      kinds: ATTACHMENT_KINDS[currentSection],
      limit: 1000, // TODO: add pagination
    },
    skip: !channelId,
    fetchPolicy: 'cache-and-network',
  })

  const handleListLayout = useCallback(({ nativeEvent }) => {
    setGridItemSize(
      (nativeEvent.layout.width - (GRID_COLUMNS - 1) * GRID_ITEM_OFFSET) / GRID_COLUMNS,
    )
  }, [])

  const renderItem = useCallback(
    ({ item, index }) => {
      switch (currentSection) {
        case Section.Media:
          return (
            <MediaItem
              item={item}
              ml={index % GRID_COLUMNS !== 0 ? `${GRID_ITEM_OFFSET}px` : 0}
              size={gridItemSize}
              onPress={() => {
                setModalAttachment(item)
              }}
            />
          )
        default:
          return null
      }
    },
    [currentSection, gridItemSize],
  )

  return (
    <Column {...rest}>
      {/* <LightSectionControl */}
      {/*  height={37} */}
      {/*  items={SECTIONS} */}
      {/*  selectedValue={currentSection} */}
      {/*  onChange={(value) => setCurrentSection(value as Section)} */}
      {/* /> */}
      <Column backgroundColor="primary" px={5}>
        <FlatList
          {...listProps}
          ListEmptyComponent={!loading ? ListEmptyComponent : null}
          data={data?.attachments?.rows}
          py={3}
          renderItem={renderItem}
          onLayout={handleListLayout}
        />
      </Column>
      <AttachmentModal
        attachment={modalAttachment}
        visible={!!modalAttachment}
        onHide={() => {
          setModalAttachment(undefined)
        }}
      />
    </Column>
  )
}

export default ChannelAttachmentList
