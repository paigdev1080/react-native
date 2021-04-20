import React from 'react'
import { StackScreenProps } from '@react-navigation/stack'

import { LogoutCoordinator } from 'coordinators'

import { Button, ScreenShadowContainer, Text } from 'components/ui'

type Props = StackScreenProps<Record<string, any | undefined>, string>

function SettingsScreen(props: Props) {
  return (
    <ScreenShadowContainer p={5}>
      <Text fontSize={2} semiBold>
        Settings
      </Text>
      <Button mt={6} title="Logout" onPress={LogoutCoordinator.start} />
    </ScreenShadowContainer>
  )
}

export default SettingsScreen
