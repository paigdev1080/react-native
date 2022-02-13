import React, { ComponentProps, useCallback, useState } from 'react'
import { ListRenderItem } from 'react-native'

import ParticipantItem from 'components/blocks/ListItems/Participant'
import { ActionSheet } from 'components/new/ui'
import { FlatList } from 'components/ui'

import { ItemSeparator } from './styles'

type Props = ComponentProps<typeof FlatList> & {
  creatorId?: string
  isViewerAdmin?: boolean
  participants?: Api.ChatParticipant[]
  onParticipantPress?: (user: Api.ChatParticipant) => void
}

function ParticipantList({ participants = [], creatorId, isViewerAdmin = false, ...rest }: Props) {
  const [sheetVisible, setSheetVisible] = useState(false)
  const [currentParticipant, setCurrentParticipant] = useState<Api.ChatParticipant>()

  const handleSheetClose = useCallback((option) => {
    setSheetVisible(false)
    console.log(option)

    // if (!currentParticipant) return
  }, [])

  const handleItemActions = useCallback((item: Api.ChatParticipant) => {
    setCurrentParticipant(item)
    setSheetVisible(true)
  }, [])

  const renderUser = useCallback<ListRenderItem<Api.ChatParticipant>>(
    ({ item }) => (
      <ParticipantItem
        isCreator={item.user?.id === creatorId}
        isViewerAdmin={isViewerAdmin}
        item={item}
        px={5}
        onActions={handleItemActions}
      />
    ),
    [creatorId, isViewerAdmin, handleItemActions],
  )

  return (
    <>
      <FlatList
        {...rest}
        ItemSeparatorComponent={ItemSeparator}
        data={participants}
        renderItem={renderUser}
      />

      <ActionSheet options={[]} title="Member" visible={sheetVisible} onClose={handleSheetClose} />
    </>
  )
}

export default ParticipantList
