import React, { useCallback } from 'react'
import { pick } from '@styled-system/props'

import ChannelItem from 'components/blocks/ListItems/Channel'
import { FlatList } from 'components/ui'

import { ItemSeparator } from './styles'

type Props = {
  channels: Api.ChatChannel[]
  loadingMore: boolean
  onChannelPress: (channel: Api.ChatChannel) => void
  onLoadMore: () => void
}

function ChannelList({ channels, onChannelPress, onLoadMore, ...rest }: Props) {
  const renderContact = useCallback(
    ({ item }) => <ChannelItem item={item} px={5} onPress={() => onChannelPress?.(item)} />,
    [onChannelPress],
  )

  return (
    <FlatList
      {...pick(rest)}
      ItemSeparatorComponent={ItemSeparator}
      data={channels}
      renderItem={renderContact}
    />
  )
}

export default ChannelList

// /* eslint no-param-reassign: 0 */
// import React, { useCallback, useEffect, useMemo, useState } from 'react'
// import { LayoutChangeEvent, LayoutRectangle } from 'react-native'
// import { DataProvider, LayoutProvider, RecyclerListView } from 'recyclerlistview'

// import isEmpty from 'lodash/isEmpty'

// import { Column } from 'components/ui'

// import ConversationItem from './ConversationItem'
// import { Indicator } from './styles'

// type Props = {
//   channels: Api.ChatChannel[]
//   loadingMore: boolean
//   onOpenConversation: (channel: Api.ChatChannel) => void
//   onLoadMore: () => void
// }

// function ConversationList({ channels, loadingMore, onOpenConversation, onLoadMore }: Props) {
//   const [layout, setLayout] = useState<Pick<LayoutRectangle, 'width' | 'height'>>({
//     width: 0,
//     height: 0,
//   })
//   const [dataProvider, setDataProvider] = useState(new DataProvider((r1, r2) => r1 !== r2))

//   const layoutProvider = useMemo(
//     () =>
//       new LayoutProvider(
//         () => 1,
//         (type, dim) => {
//           dim.width = layout.width
//           dim.height = 74
//         },
//       ),
//     [layout],
//   )

//   const handleLayout = useCallback((event: LayoutChangeEvent) => {
//     setLayout(event.nativeEvent.layout)
//   }, [])

//   useEffect(() => {
//     setDataProvider((prevState) => prevState.cloneWithRows(channels))
//   }, [channels])

//   const rowRenderer = useCallback(
//     (type: any, item: Api.ChatChannel, index: number) => (
//       <ConversationItem channel={item} first={index === 0} onPress={onOpenConversation} />
//     ),
//     [onOpenConversation],
//   )

//   const renderFooter = useCallback(() => {
//     if (loadingMore) {
//       return (
//         <Column mt={4} alignCenter>
//           <Indicator />
//         </Column>
//       )
//     }

//     return null
//   }, [loadingMore])

//   if (isEmpty(dataProvider.getAllData())) {
//     return <Column stretch onLayout={handleLayout} />
//   }

//   return (
//     <Column stretch onLayout={handleLayout}>
//       <RecyclerListView
//         dataProvider={dataProvider}
//         layoutProvider={layoutProvider}
//         renderFooter={renderFooter}
//         rowRenderer={rowRenderer}
//         onEndReached={onLoadMore}
//         onEndReachedThreshold={layout.height / 1.5}
//       />
//     </Column>
//   )
// }

// export default ConversationList
