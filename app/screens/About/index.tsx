import React, { useCallback } from 'react'
import { Linking } from 'react-native'
import { StackScreenProps } from '@react-navigation/stack'
import Rate from 'react-native-rate'

import { feedbackIcon, logoBorderlessSmallImage, supportIcon } from 'assets/images'

import { APPSTORE_APP_ID, GOOGLE_PACKAGE_NAME, SUPPORT_EMAIL } from 'constants/values'

import { SettingItem } from 'components/blocks'
import { Column, Icon } from 'components/ui'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onAboutApp?: () => void
}

// TODO: localize
function AboutScreen({ onAboutApp }: Props) {
  const handleRate = useCallback(() => {
    const options = {
      AppleAppID: APPSTORE_APP_ID,
      GooglePackageName: GOOGLE_PACKAGE_NAME,
      openAppStoreIfInAppFails: true,
      preferInApp: true,
    }

    Rate.rate(options, () => {})
  }, [])

  const handleSupportEmail = useCallback(async () => {
    const url = `mailto:${SUPPORT_EMAIL}`
    if (await Linking.canOpenURL(url)) {
      await Linking.openURL(url)
    }
  }, [])

  return (
    <Column py={3}>
      <SettingItem
        px={6}
        renderIcon={() => <Icon glyph={logoBorderlessSmallImage} height={25} width={24} />}
        title="About Sappchat"
        onPress={onAboutApp}
      />

      <SettingItem
        px={6}
        renderIcon={() => <Icon glyph={feedbackIcon} height={25} width={24} />}
        title="Feedback"
        onPress={handleRate}
      />

      <SettingItem
        px={6}
        renderIcon={() => <Icon glyph={supportIcon} height={25} width={24} />}
        title="Help / Contact"
        onPress={handleSupportEmail}
      />
    </Column>
  )
}

AboutScreen.defaultProps = {
  onAboutApp: undefined,
}

export default AboutScreen
