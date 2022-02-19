import React, { useCallback } from 'react'
import { Linking, Platform } from 'react-native'

import { maintenanceDownloadImage } from 'assets/images'

import { APPSTORE_APP_ID, GOOGLE_PACKAGE_NAME } from 'constants/values'

import { Column, Image, ScreenGradientBackground, Text } from 'components/ui'

import { Button, Content } from './styles'

const STORE_URL = Platform.select({
  ios: `https://apps.apple.com/jm/app/sappchat/id${APPSTORE_APP_ID}`,
  android: `https://play.google.com/store/apps/details?id=${GOOGLE_PACKAGE_NAME}&hl=ru&gl=US`,
})

// TODO: localize
function MaintenanceScreen() {
  const handleStoreOpen = useCallback(async () => {
    if (!STORE_URL || !(await Linking.canOpenURL(STORE_URL))) return
    await Linking.openURL(STORE_URL)
  }, [])

  return (
    <Column alignCenter justifyCenter stretch>
      <ScreenGradientBackground />
      <Content>
        <Image size={95} source={maintenanceDownloadImage} />
        <Text fontSize={2} mt={6} semiBold>
          Download new version
        </Text>
        <Text color="textSecondary" mt={4} width={240} alignCenter>
          You need to download a new version or wait until this version will be updated to the new
          version
        </Text>
        <Button mt={6} onPress={handleStoreOpen}>
          <Text color="textContrast" fontSize={2} semiBold>
            OK
          </Text>
        </Button>
      </Content>
    </Column>
  )
}

export default MaintenanceScreen
