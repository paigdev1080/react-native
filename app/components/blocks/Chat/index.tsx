import React, { useCallback, useMemo } from 'react'

import ChatControls from 'components/blocks/ChatControls'
import { Column } from 'components/ui'

import { DateHeader } from './headers'
import { TextItem } from './items'
import { ItemSeparator, List } from './styles'
import { processMessages, TEST_MESSAGES, USER_ID } from './utils'

function Chat() {
  const sections = useMemo(() => processMessages(TEST_MESSAGES), [])

  const renderSectionHeader = useCallback(({ section }) => <DateHeader date={section.date} />, [])

  const renderItem = useCallback(
    ({ item }) => (
      <TextItem
        incoming={item.userId !== USER_ID}
        message={item}
        showDate={item.showDate}
        showUserImage
      />
    ),
    [],
  )

  return (
    <Column stretch>
      <List
        ItemSeparatorComponent={ItemSeparator}
        pb={3}
        renderItem={renderItem}
        renderSectionHeader={renderSectionHeader}
        sections={sections}
      />
      <ChatControls />
    </Column>
  )
}

export default Chat
