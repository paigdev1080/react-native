import React, { useCallback, useEffect, useState } from 'react'
import { useMutation } from '@apollo/client'
import { useNavigation } from '@react-navigation/native'
import { StackScreenProps } from '@react-navigation/stack'
import { DateTime } from 'luxon'

import {
  crossIcon,
  settingsAboutIcon,
  settingsDarkModeIcon,
  settingsDeactivateIcon,
  // settingsLanguageIcon,
  settingsLogOutIcon,
  settingsPrivacyIcon,
} from 'assets/images'

import deactivateMutation from 'graphql/mutations/deactivate.graphql'
import reactivateMutation from 'graphql/mutations/reactivate.graphql'

import { Routes } from 'constants/navigation'
import { ThemeAppearance } from 'constants/theme'

import { useApp } from 'services/app'
import t, { useScopedI18n } from 'services/i18n'
import { setAppearance, useTheme } from 'services/store/theme'
import { showError } from 'services/toast'
import { useWalletConnect } from 'services/walletconnect'

import Utils from 'utils'

import { LogoutCoordinator } from 'coordinators'

import { SettingItem } from 'components/blocks'
import { Icon, ScrollView, Switch, Text } from 'components/ui'

import { DeactivateModal, ReactivateModal } from './Modals'
import { ProfileCard } from './styles'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onAbout?: () => void
  onPrivacy?: () => void
}

enum ModalKind {
  Deactivate,
  Reactivate,
}

function SettingsScreen({ onAbout, onPrivacy }: Props) {
  const [loading, setLoading] = useState(false)
  const [modalKind, setModalKind] = useState<ModalKind | undefined>(undefined)

  const navigation = useNavigation()
  const { viewer } = useApp()
  const s = useScopedI18n('screen.settings')
  const { darkMode } = useTheme()
  const { disconnect } = useWalletConnect()

  const [deactivate] = useMutation(deactivateMutation)
  const [reactivate] = useMutation(reactivateMutation)

  const handleProfile = useCallback(() => {
    navigation.navigate(Routes.EditProfileNavigator, {
      screen: Routes.EditProfile,
    })
  }, [navigation])

  const handleModeChange = useCallback((nextValue) => {
    setAppearance(nextValue ? ThemeAppearance.Dark : ThemeAppearance.Light)
  }, [])

  const renderDeactivateAccessory = useCallback(() => {
    if (!viewer?.deactivationAt) return <></>

    return (
      <Text>{DateTime.fromISO(viewer.deactivationAt).toLocaleString(DateTime.DATETIME_SHORT)}</Text>
    )
  }, [viewer])

  const handleActivationAction = useCallback(() => {
    setModalKind(viewer?.deactivationAt ? ModalKind.Reactivate : ModalKind.Deactivate)
  }, [viewer])

  const handleModalAction = useCallback(
    (kind: ModalKind) => async () => {
      try {
        setLoading(true)
        const mutation = kind === ModalKind.Deactivate ? deactivate : reactivate
        await mutation()
      } catch (error) {
        showError({
          title: t('common.toastMessage.error.title'),
          message: Utils.Error.formatMessage(error.message),
        })
      } finally {
        setLoading(false)
        setModalKind(undefined)
      }
    },
    [deactivate, reactivate],
  )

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
        onPress={() => {
          handleModeChange(!darkMode)
        }}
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
        renderAccessory={renderDeactivateAccessory}
        renderIcon={() => (
          <Icon glyph={crossIcon} height={18} tintColor="genericControlSecondary" width={18} />
        )}
        title={s('button.disconnectWalletconnect')}
        onPress={disconnect}
      />

      <SettingItem
        px={6}
        renderAccessory={renderDeactivateAccessory}
        renderIcon={() => <Icon glyph={settingsDeactivateIcon} height={25} width={24} />}
        title={s(viewer?.deactivationAt ? 'button.reactivate' : 'button.deactivate')}
        onPress={handleActivationAction}
      />

      <SettingItem
        px={6}
        renderIcon={() => <Icon glyph={settingsLogOutIcon} size={20} />}
        title={s('button.logOut')}
        arrowHidden
        onPress={LogoutCoordinator.start}
      />

      <DeactivateModal
        loading={loading}
        visible={modalKind === ModalKind.Deactivate}
        onAction={handleModalAction(ModalKind.Deactivate)}
        onClose={() => {
          setModalKind(undefined)
        }}
      />

      <ReactivateModal
        loading={loading}
        visible={modalKind === ModalKind.Reactivate}
        onAction={handleModalAction(ModalKind.Reactivate)}
        onClose={() => {
          setModalKind(undefined)
        }}
      />
    </ScrollView>
  )
}

SettingsScreen.defaultProps = {
  onAbout: undefined,
  onPrivacy: undefined,
}

export default SettingsScreen
