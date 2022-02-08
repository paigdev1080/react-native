import React from 'react'
import { StackScreenProps } from '@react-navigation/stack'
import VersionNumber from 'react-native-version-number'

import { chevronRightIcon } from 'assets/images'

import AppConfig from 'config/app'

import { Column, Icon, Text } from 'components/ui'

import { Button } from './styles'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onPrivacy?: () => void
  onTermsOfService?: () => void
}

const isHermes = () => typeof HermesInternal === 'object' && HermesInternal !== null

// TODO: localize
function AboutAppScreen({ onPrivacy, onTermsOfService }: Props) {
  return (
    <Column px={5} py={6}>
      <Text fontSize={2} numberOfLines={1} medium>
        Version
      </Text>
      <Text color="textDescription" mt={3} numberOfLines={1} medium>
        {VersionNumber.appVersion} ({VersionNumber.buildVersion}) {!!isHermes() && 'H'}
        {AppConfig.isProduction ? 'P' : 'S'}
      </Text>

      <Button mt={8} onPress={onTermsOfService}>
        <Text fontSize={2} numberOfLines={1} medium>
          Terms of Service
        </Text>
        <Icon glyph={chevronRightIcon} height={16} tintColor="textPrimary" width={9} />
      </Button>

      <Button mt={6} onPress={onPrivacy}>
        <Text fontSize={2} numberOfLines={1} medium>
          Privacy Policy
        </Text>
        <Icon glyph={chevronRightIcon} height={16} tintColor="textPrimary" width={9} />
      </Button>
    </Column>
  )
}

AboutAppScreen.defaultProps = {
  onPrivacy: undefined,
  onTermsOfService: undefined,
}

export default AboutAppScreen
