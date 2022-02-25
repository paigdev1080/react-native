import React from 'react'
import { StackScreenProps } from '@react-navigation/stack'
import VersionNumber from 'react-native-version-number'

import AppConfig from 'config/app'

import { SettingItem } from 'components/blocks'
import { Column, Text } from 'components/ui'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onPrivacy?: () => void
  onTermsOfService?: () => void
}

const isHermes = () => typeof HermesInternal === 'object' && HermesInternal !== null

// TODO: localize
function AboutAppScreen({ onPrivacy, onTermsOfService }: Props) {
  return (
    <Column py={3}>
      <Column backgroundColor="primary" px={5} py={4}>
        <Text numberOfLines={1} medium>
          Version
        </Text>
        <Text color="textDescription" mt={2} numberOfLines={1}>
          {VersionNumber.appVersion} ({VersionNumber.buildVersion}) {!!isHermes() && 'H'}
          {AppConfig.isProduction ? 'P' : 'S'}
        </Text>
      </Column>
      <SettingItem mt={1} title="Terms of Service" onPress={onTermsOfService} />
      <SettingItem mt={1} title="Privacy Policy" onPress={onPrivacy} />
    </Column>
  )
}

AboutAppScreen.defaultProps = {
  onPrivacy: undefined,
  onTermsOfService: undefined,
}

export default AboutAppScreen
