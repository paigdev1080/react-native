/* eslint no-param-reassign: 0 */
import React, { useEffect, useMemo, useState } from 'react'
import { DataProvider, LayoutProvider, RecyclerListView } from 'recyclerlistview'

import isEmpty from 'lodash/isEmpty'

import { Column } from 'components/ui'

import ConversationItem from './ConversationItem'

type Props = {
  channels: Api.ChatChannel[]
  onOpenConversation: (channel: Api.ChatChannel) => void
}

function ConversationList({ channels, onOpenConversation }: Props) {
  const [width, setWidth] = useState(0)
  const [dataProvider, setDataProvider] = useState(new DataProvider((r1, r2) => r1 !== r2))

  const layoutProvider = useMemo(
    () =>
      new LayoutProvider(
        () => 1,
        (type, dim) => {
          dim.width = width
          dim.height = 74
        },
      ),
    [width],
  )

  const handleLayout = (event: any) => {
    setWidth(event.nativeEvent.layout.width)
  }

  useEffect(() => {
    setDataProvider((prevState) => prevState.cloneWithRows(channels))
  }, [channels])

  if (isEmpty(dataProvider.getAllData())) {
    return <Column stretch onLayout={handleLayout} />
  }

  const rowRenderer = (type: any, item: Api.ChatChannel, index: number) => (
    <ConversationItem channel={item} first={index === 0} onPress={onOpenConversation} />
  )

  return (
    <Column stretch onLayout={handleLayout}>
      <RecyclerListView
        dataProvider={dataProvider}
        layoutProvider={layoutProvider}
        rowRenderer={rowRenderer}
      />
    </Column>
  )
}

export default ConversationList
