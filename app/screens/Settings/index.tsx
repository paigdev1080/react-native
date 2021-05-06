import React, { useEffect } from 'react'
import { useNavigation } from '@react-navigation/native'
import { StackScreenProps } from '@react-navigation/stack'

import {
  settingsAboutIcon,
  settingsLanguageIcon,
  settingsLogOutIcon,
  settingsPrivacyIcon,
} from 'assets/images'

import { useScopedI18n } from 'services/i18n'

import { LogoutCoordinator } from 'coordinators'

import { SettingItem } from 'components/blocks'
import { Icon, ScrollView } from 'components/ui'

import { ProfileCard } from './styles'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onOpenPrivacy: () => void
}

function SettingsScreen({ onOpenPrivacy }: Props) {
  const navigation = useNavigation()
  const s = useScopedI18n('screen.settings')

  useEffect(() => {
    navigation.setOptions({
      renderBottomContent: () => <ProfileCard mx={4} />,
    })
  }, [navigation])

  return (
    <ScrollView py={10}>
      <SettingItem
        renderIcon={() => <Icon glyph={settingsPrivacyIcon} height={21} width={16} />}
        title={s('button.privacy')}
        onPress={onOpenPrivacy}
      />

      <SettingItem
        renderIcon={() => <Icon glyph={settingsLanguageIcon} size={20} />}
        title={s('button.language')}
      />

      <SettingItem
        renderIcon={() => <Icon glyph={settingsAboutIcon} size={20} />}
        title={s('button.about')}
      />

      <SettingItem
        renderIcon={() => <Icon glyph={settingsLogOutIcon} size={20} />}
        title={s('button.logOut')}
        onPress={LogoutCoordinator.start}
      />
    </ScrollView>
  )
}

export default SettingsScreen
