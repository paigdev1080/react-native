import React, { useCallback } from 'react'
import { TouchableOpacity } from 'react-native-gesture-handler'

import { sideMenuLogoutIcon } from 'assets/images'

import { LogoutCoordinator } from 'coordinators'

import { Icon, Row, Text } from 'components/ui'

function LogoutButton() {
  const handlePress = useCallback(() => {
    LogoutCoordinator.start()
  }, [])

  return (
    <TouchableOpacity onPress={handlePress}>
      <Row alignCenter>
        <Icon glyph={sideMenuLogoutIcon} height={18} tintColor="statusNegative" width={16} />
        <Text color="statusNegative">Logout</Text>
      </Row>
    </TouchableOpacity>
  )
}

export default LogoutButton
