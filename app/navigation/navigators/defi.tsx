import React, { useCallback } from 'react'
import { useNavigation } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'

import { Routes } from 'constants/navigation'

import t from 'services/i18n'
import { useWalletConnect } from 'services/walletconnect'

import { DeFiScreen } from 'screens'

import { TitledHeader } from 'components/new/headers'

const Stack = createStackNavigator()

function DeFiNavigator() {
  const navigation = useNavigation()
  const { connector, connect, createWalletsIfNeeded } = useWalletConnect()

  // TODO: temp and dirty
  const handleStake = useCallback(async () => {
    if (connector.connected) {
      navigation.navigate(Routes.DeFiStake)
      return
    }

    const accounts = await connect()
    await createWalletsIfNeeded(accounts)
  }, [connect, connector, createWalletsIfNeeded, navigation])
  // --

  const handleStakeSelect = useCallback(
    (stake: any) => {
      navigation.navigate(Routes.DeFiDetail, {
        pool: stake.pool,
        walletId: stake.wallet?.id,
      })
    },
    [navigation],
  )

  return (
    <Stack.Navigator
      headerMode="screen"
      screenOptions={{
        header: (props) => <TitledHeader {...props} />,
      }}
    >
      <Stack.Screen
        name={Routes.DeFi}
        options={{
          title: t('screen.defi.title'),
        }}
      >
        {(props) => (
          <DeFiScreen {...props} onStake={handleStake} onStakeSelect={handleStakeSelect} />
        )}
      </Stack.Screen>
    </Stack.Navigator>
  )
}

export default DeFiNavigator
