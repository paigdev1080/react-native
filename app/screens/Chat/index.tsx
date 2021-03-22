import React from 'react'

import { SafeAreaView } from 'services/safeArea'

import { LogoutCoordinator } from 'coordinators'

import { Button, Column } from 'components/ui'

function ChatScreen() {
  return (
    <SafeAreaView top>
      <Column alignCenter justifyCenter stretch>
        <Button title="Chat Log out" onPress={LogoutCoordinator.start} />
      </Column>
    </SafeAreaView>
  )
}

export default ChatScreen
