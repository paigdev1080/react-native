import React from 'react'
import { StackScreenProps } from '@react-navigation/stack'

import { LogoutCoordinator } from 'coordinators'

import { Button, Column, Text } from 'components/ui'

type Props = StackScreenProps<Record<string, any | undefined>, string>

function SettingsScreen(props: Props) {
  return (
    <Column stretch>
      <Text fontSize={2} semiBold>
        Settings
      </Text>
      <Button mt={6} title="Logout" onPress={LogoutCoordinator.start} />
    </Column>
  )
}

export default SettingsScreen
