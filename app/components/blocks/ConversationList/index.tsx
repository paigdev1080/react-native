/* eslint no-param-reassign: 0 */
import React, { useEffect, useMemo, useState } from 'react'
import { DataProvider, LayoutProvider, RecyclerListView } from 'recyclerlistview'

import isEmpty from 'lodash/isEmpty'

import { ChatChannelKind } from 'constants/values'

import { Column } from 'components/ui'

import ConversationItem from './ConversationItem'
import { Indicator } from './styles'

type Props = {
  channels: Api.ChatChannel[]
  loadingMore: boolean
  onOpenConversation: (channel: Api.ChatChannel) => void
  onOpenChannel: (channel: Api.ChatChannel) => void
  onLoadMore: () => void
}

function ConversationList({
  channels,
  loadingMore,
  onOpenConversation,
  onOpenChannel,
  onLoadMore,
}: Props) {
  const [layout, setLayout] = useState({ width: 0, height: 0 })
  const [dataProvider, setDataProvider] = useState(new DataProvider((r1, r2) => r1 !== r2))

  const layoutProvider = useMemo(
    () =>
      new LayoutProvider(
        () => 1,
        (type, dim) => {
          dim.width = layout.width
          dim.height = 74
        },
      ),
    [layout],
  )

  const handleLayout = (event: any) => {
    setLayout(event.nativeEvent.layout)
  }

  useEffect(() => {
    setDataProvider((prevState) => prevState.cloneWithRows(channels))
  }, [channels])

  if (isEmpty(dataProvider.getAllData())) {
    return <Column stretch onLayout={handleLayout} />
  }

  const renderFooter = () => {
    if (loadingMore) {
      return (
        <Column mt={4} alignCenter>
          <Indicator />
        </Column>
      )
    }

    return null
  }

  const rowRenderer = (type: any, item: Api.ChatChannel, index: number) => {
    if (item.kind === ChatChannelKind.Broadcast) {
      return <ConversationItem channel={item} first={index === 0} onPress={onOpenChannel} />
    }
    return <ConversationItem channel={item} first={index === 0} onPress={onOpenConversation} />
  }

  return (
    <Column stretch onLayout={handleLayout}>
      <RecyclerListView
        dataProvider={dataProvider}
        layoutProvider={layoutProvider}
        renderFooter={renderFooter}
        rowRenderer={rowRenderer}
        onEndReached={onLoadMore}
        onEndReachedThreshold={layout.height / 1.5}
      />
    </Column>
  )
}

export default ConversationList
