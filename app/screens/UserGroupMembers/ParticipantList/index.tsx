/* eslint no-param-reassign: 0 */

import React, { useEffect, useMemo, useState } from 'react'
import { DataProvider, LayoutProvider, RecyclerListView } from 'recyclerlistview'

import isEmpty from 'lodash/isEmpty'

import { Column } from 'components/ui'

import ParticipantItem from './ParticipantItem'

type Props = {
  isViewerAdmin: boolean
  creatorId: string
  participants: Api.ChatParticipant[]
  viewerId?: string
  onChangeAccess: (userId: string, admin: boolean) => void
  onRemove: (userId: string) => void
}

function ParticipantList({
  participants,
  creatorId,
  viewerId,
  isViewerAdmin,
  onChangeAccess,
  onRemove,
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

  const rowRenderer = (type: any, item: Api.ChatParticipant, index: number) => (
    <ParticipantItem
      first={index === 0}
      isParticipantCreator={item.user.id === creatorId}
      isParticipantViewer={item.user.id === viewerId}
      isViewerAdmin={isViewerAdmin}
      participant={item}
      onChangeAccess={onChangeAccess}
      onRemove={onRemove}
    />
  )

  const handleLayout = (event: any) => {
    setLayout(event.nativeEvent.layout)
  }

  useEffect(() => {
    setDataProvider((prevState) => prevState.cloneWithRows(participants))
  }, [participants])

  if (isEmpty(dataProvider.getAllData())) {
    return <Column stretch onLayout={handleLayout} />
  }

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

export default ParticipantList
