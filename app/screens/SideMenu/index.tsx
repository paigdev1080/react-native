import React, { useCallback } from 'react'
import { DrawerContentComponentProps } from '@react-navigation/drawer'
import { TouchableOpacity } from 'react-native-gesture-handler'

import {
  autoAppearanceIcon,
  crossIcon,
  darkAppearanceIcon,
  lightAppearanceIcon,
  sideMenuChangeEmailIcon,
  sideMenuChangePasswordIcon,
  sideMenuEditProfileIcon,
  sideMenuLogoutIcon,
  sideMenuPrivacyPolicyIcon,
  sideMenuRateAppIcon,
  sideMenuTermsOfUseIcon,
} from 'assets/images'

import { Routes } from 'constants/navigation'
import { ThemeAppearance } from 'constants/theme'

import { useApp } from 'services/app'
import { useScopedI18n } from 'services/i18n'
import { SafeAreaView } from 'services/safeArea'
import { setAppearance, useAppearance } from 'services/store/theme'

import Utils from 'utils'

import { LogoutCoordinator } from 'coordinators'

import { UserImage } from 'components/blocks'
import { Column, Icon, Row, ScrollView, Tabs, Text } from 'components/ui'

import SideMenuItem from './Item'

type Props = DrawerContentComponentProps

function SideMenuScreen({ navigation }: Props) {
  const { viewer } = useApp()
  const appearance = useAppearance()
  const s = useScopedI18n('screen.sideMenu')

  const handleClose = useCallback(() => {
    navigation.closeDrawer()
  }, [navigation])

  const handleChangeTab = useCallback((nextAppearance) => {
    setAppearance(nextAppearance)
  }, [])

  const handleEditProfilePress = useCallback(() => {
    navigation.navigate(Routes.EditProfileNavigator)
  }, [navigation])

  return (
    <Column backgroundColor="background" stretch>
      <SafeAreaView bottom top>
        <Row height={50} pt={3} px={5} borderBottom justifyEnd>
          <TouchableOpacity onPress={handleClose}>
            <Icon glyph={crossIcon} size={18} tintColor="genericPrimary" />
          </TouchableOpacity>
        </Row>

        <Row p={5} alignCenter borderBottom>
          <Column mr={5}>
            <UserImage image={viewer?.profile?.avatar?.medium?.url} size={80} />
          </Column>

          <Column stretch>
            <Text numberOfLines={2}>{Utils.User.formatFullName(viewer)}</Text>

            <Text color="textNeutral" mt={3} numberOfLines={1}>
              {viewer?.primaryEmailCredential?.email}
            </Text>
          </Column>
        </Row>

        <ScrollView contentContainerStyle={{ flexGrow: 1 }} pb={6} pt={4}>
          <Column stretch>
            <SideMenuItem
              iconGlyph={sideMenuEditProfileIcon}
              iconProps={{ width: 16, height: 18 }}
              title={s('item.editProfile')}
              onPress={handleEditProfilePress}
            />

            <SideMenuItem
              iconGlyph={sideMenuChangeEmailIcon}
              iconProps={{ width: 19, height: 16 }}
              title={s('item.changeEmail')}
            />

            <SideMenuItem
              iconGlyph={sideMenuChangePasswordIcon}
              iconProps={{ width: 16, height: 18 }}
              title={s('item.changePassword')}
            />
          </Column>

          <Column>
            <SideMenuItem
              iconGlyph={sideMenuRateAppIcon}
              iconProps={{ width: 18, height: 17 }}
              title={s('item.rateApp')}
            />

            <SideMenuItem
              iconGlyph={sideMenuPrivacyPolicyIcon}
              iconProps={{ width: 20, height: 16 }}
              title={s('item.privacyPolicy')}
            />

            <SideMenuItem
              iconGlyph={sideMenuTermsOfUseIcon}
              iconProps={{ width: 15, height: 18 }}
              title={s('item.termsOfUse')}
            />
          </Column>

          <Column mt={5} px={5}>
            <Text color="textNeutral" mb={3}>
              {s('phrase.appearance')}
            </Text>

            <Row>
              <Tabs
                activeId={appearance}
                tabs={[
                  {
                    id: ThemeAppearance.Auto,
                    label: s('phrase.autoMode'),
                    iconGlyph: autoAppearanceIcon,
                    iconProps: {
                      size: 18,
                    },
                  },
                  {
                    id: ThemeAppearance.Dark,
                    label: s('phrase.darkMode'),
                    iconGlyph: darkAppearanceIcon,
                    iconProps: {
                      size: 16,
                    },
                  },
                  {
                    id: ThemeAppearance.Light,
                    label: s('phrase.lightMode'),
                    iconGlyph: lightAppearanceIcon,
                    iconProps: {
                      size: 18,
                    },
                  },
                ]}
                stretch
                onChangeTab={handleChangeTab}
              />
            </Row>
          </Column>
        </ScrollView>

        <Column height="66px" borderTop justifyCenter>
          <SideMenuItem
            iconGlyph={sideMenuLogoutIcon}
            iconProps={{ width: 16, height: 18 }}
            title={s('item.logout')}
            destructive
            onPress={LogoutCoordinator.start}
          />
        </Column>
      </SafeAreaView>
    </Column>
  )
}

export default SideMenuScreen
