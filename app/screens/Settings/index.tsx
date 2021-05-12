import React, { useCallback, useEffect } from 'react'
import { useNavigation } from '@react-navigation/native'
import { StackScreenProps } from '@react-navigation/stack'

import {
  settingsAboutIcon,
  settingsDarkModeIcon,
  // settingsLanguageIcon,
  settingsLogOutIcon,
  settingsPrivacyIcon,
} from 'assets/images'

import { Routes } from 'constants/navigation'
import { ThemeAppearance } from 'constants/theme'

import { useScopedI18n } from 'services/i18n'
import { setAppearance, useTheme } from 'services/store/theme'
import { useTransactionValue } from 'services/wallet/value'

import { LogoutCoordinator } from 'coordinators'

import { SettingItem } from 'components/blocks'
import { Icon, ScrollView, Switch } from 'components/ui'

import { ProfileCard } from './styles'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onAbout?: () => void
  onPrivacy?: () => void
}

function SettingsScreen({ onAbout, onPrivacy }: Props) {
  const navigation = useNavigation()
  const s = useScopedI18n('screen.settings')
  const { darkMode } = useTheme()

  useTransactionValue(100, 'bitcoin')

  const handleProfile = useCallback(() => {
    navigation.navigate(Routes.EditProfileNavigator, {
      screen: Routes.EditProfile,
    })
  }, [navigation])

  const handleModeChange = useCallback((nextValue) => {
    setAppearance(nextValue ? ThemeAppearance.Dark : ThemeAppearance.Light)
  }, [])

  useEffect(() => {
    navigation.setOptions({
      renderBottomContent: () => <ProfileCard mx={4} onPress={handleProfile} />,
    })
  }, [navigation, handleProfile])

  return (
    <ScrollView py={10}>
      <SettingItem
        px={6}
        renderAccessory={() => <Switch value={darkMode} onChange={handleModeChange} />}
        renderIcon={() => <Icon glyph={settingsDarkModeIcon} size={20} />}
        title={s('button.darkMode')}
        onPress={() => handleModeChange(!darkMode)}
      />

      <SettingItem
        px={6}
        renderIcon={() => <Icon glyph={settingsPrivacyIcon} height={21} width={16} />}
        title={s('button.privacy')}
        onPress={onPrivacy}
      />

      {/* <SettingItem
        renderIcon={() => <Icon glyph={settingsLanguageIcon} size={20} />}
        title={s('button.language')}
      /> */}

      <SettingItem
        px={6}
        renderIcon={() => <Icon glyph={settingsAboutIcon} size={20} />}
        title={s('button.about')}
        onPress={onAbout}
      />

      <SettingItem
        px={6}
        renderIcon={() => <Icon glyph={settingsLogOutIcon} size={20} />}
        title={s('button.logOut')}
        onPress={LogoutCoordinator.start}
      />
    </ScrollView>
  )
}

SettingsScreen.defaultProps = {
  onAbout: undefined,
  onPrivacy: undefined,
}

export default SettingsScreen
