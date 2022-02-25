import React from 'react'
import { useNavigation } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'

import { Routes } from 'constants/navigation'
import { PRIVACY_URL, TERMS_URL } from 'constants/values'

import t from 'services/i18n'
import { SafeAreaView } from 'services/safeArea'

import { AboutAppScreen, AboutScreen, WebScreen } from 'screens'

import { GenericHeader } from 'components/headers'
import { MainHeader } from 'components/new/headers'

const Stack = createStackNavigator()

function AboutNavigator() {
  const navigation = useNavigation()

  return (
    <Stack.Navigator
      headerMode="screen"
      screenOptions={{
        header: (props) => <MainHeader {...props} />,
      }}
    >
      <Stack.Screen
        name={Routes.AboutRoot}
        options={{
          title: t('screen.about.title'),
        }}
      >
        {(props) => (
          <SafeAreaView bottom>
            <AboutScreen
              {...props}
              onAboutApp={() => {
                navigation.navigate(Routes.AboutApp)
              }}
            />
          </SafeAreaView>
        )}
      </Stack.Screen>

      <Stack.Screen
        name={Routes.AboutApp}
        options={{
          title: t('screen.aboutApp.title'),
        }}
      >
        {(props) => (
          <SafeAreaView bottom>
            <AboutAppScreen
              {...props}
              onPrivacy={() => {
                navigation.navigate(Routes.AboutPrivacy, { uri: PRIVACY_URL })
              }}
              onTermsOfService={() => {
                navigation.navigate(Routes.AboutTermsOfService, { uri: TERMS_URL })
              }}
            />
          </SafeAreaView>
        )}
      </Stack.Screen>

      <Stack.Screen
        name={Routes.AboutTermsOfService}
        options={{
          title: t('screen.termsOfService.title'),
        }}
      >
        {(props) => (
          <SafeAreaView bottom>
            <WebScreen {...props} />
          </SafeAreaView>
        )}
      </Stack.Screen>

      <Stack.Screen
        name={Routes.AboutPrivacy}
        options={{
          title: t('screen.privacyPolicy.title'),
        }}
      >
        {(props) => (
          <SafeAreaView bottom>
            <WebScreen {...props} />
          </SafeAreaView>
        )}
      </Stack.Screen>
    </Stack.Navigator>
  )
}

export default AboutNavigator
