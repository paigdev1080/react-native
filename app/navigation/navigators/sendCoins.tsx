import React, { ElementRef, useCallback, useRef } from 'react'
import { useNavigation } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'

import { Routes } from 'constants/navigation'

import t from 'services/i18n'
import { SafeAreaView } from 'services/safeArea'

import { ContactsWalletsScreen, SendCoinsScreen, WalletsScreen } from 'screens'

import { GenericHeader } from 'components/headers'

const Stack = createStackNavigator()

function SendCoinsNavigator() {
  const sendCoinsScreenRef = useRef<ElementRef<typeof SendCoinsScreen>>(null)
  const navigation = useNavigation()

  const navigateToRoot = useCallback(() => {
    navigation.navigate(Routes.SendCoinsRoot)
  }, [navigation])

  const handleSendCoinsWalletSelect = useCallback(() => {
    navigation.navigate(Routes.SendCoinsWallets)
  }, [navigation])

  const handleSendCoinsContactSelect = useCallback(
    (coin) => {
      navigation.navigate(Routes.SendCoinsContacts, { coin })
    },
    [navigation],
  )

  const handleWalletsWalletSelect = useCallback(
    (wallet) => {
      sendCoinsScreenRef.current?.setWallet(wallet)
      navigation.navigate(Routes.SendCoinsRoot)
    },
    [navigation],
  )

  const handleContactsWalletsContactSelect = useCallback(
    (contact) => {
      sendCoinsScreenRef.current?.setContact(contact)
      navigation.navigate(Routes.SendCoinsRoot)
    },
    [navigation],
  )

  return (
    <Stack.Navigator
      headerMode="screen"
      screenOptions={{
        header: (props) => <GenericHeader {...props} onBack={navigation.goBack} />,
      }}
    >
      <Stack.Screen
        name={Routes.SendCoinsRoot}
        options={{
          title: t('screen.sendCoins.title'),
        }}
      >
        {(props) => (
          <SafeAreaView bottom>
            <SendCoinsScreen
              {...props}
              ref={sendCoinsScreenRef}
              onContactSelect={handleSendCoinsContactSelect}
              onFinish={() => {
                navigation.goBack()
              }}
              onWalletSelect={handleSendCoinsWalletSelect}
            />
          </SafeAreaView>
        )}
      </Stack.Screen>

      <Stack.Screen
        name={Routes.SendCoinsWallets}
        options={{
          header: (props) => <GenericHeader {...props} onBack={navigateToRoot} />,
          title: 'Choose an Asset', // TODO: localize
        }}
      >
        {(props) => <WalletsScreen {...props} onWalletSelect={handleWalletsWalletSelect} />}
      </Stack.Screen>

      <Stack.Screen
        name={Routes.SendCoinsContacts}
        options={{
          header: (props) => <GenericHeader {...props} onBack={navigateToRoot} />,
          title: 'Choose a Contact', // TODO: localize
        }}
      >
        {(props) => (
          <SafeAreaView bottom>
            <ContactsWalletsScreen
              {...props}
              onContactSelect={handleContactsWalletsContactSelect}
            />
          </SafeAreaView>
        )}
      </Stack.Screen>
    </Stack.Navigator>
  )
}

export default SendCoinsNavigator
