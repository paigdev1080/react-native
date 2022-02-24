import React, { ElementRef, useCallback, useRef, useState } from 'react'
import { useMutation, useQuery } from '@apollo/client'
import { useNavigation } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'

import join from 'lodash/join'

import setMemoMutation from 'graphql/mutations/setMemo.graphql'
import meQuery from 'graphql/queries/me.graphql'

import { Routes } from 'constants/navigation'

import t from 'services/i18n'
import { SafeAreaView } from 'services/safeArea'
import { showError } from 'services/toast'

import Utils from 'utils'

import { CheckMemoScreen, SignUpMemoScreen } from 'screens'

import { GenericHeader } from 'components/headers'

const Stack = createStackNavigator()

// TODO: localize
function MemoSetupNavigator() {
  const checkMemoScreenRef = useRef<ElementRef<typeof CheckMemoScreen>>(null)
  const [currentMemo, setCurrentMemo] = useState<string | undefined>(undefined)

  const { refetch: refetchMe } = useQuery(meQuery)
  const [setMemo] = useMutation(setMemoMutation)
  const navigation = useNavigation()

  const handleMemoFinish = useCallback(
    (memo) => {
      setCurrentMemo(memo)
      navigation.navigate(Routes.MemoSetupConfirm, { memo })
    },
    [navigation],
  )

  const handleCheckMemoFinish = useCallback(async () => {
    if (!currentMemo) return

    try {
      checkMemoScreenRef.current?.setLoading(true)

      await setMemo({ variables: { memo: join(currentMemo, ' ') } })

      setCurrentMemo(undefined)
      await refetchMe()
    } catch (error: any) {
      checkMemoScreenRef.current?.setLoading(false)
      showError({
        title: t('common.toastMessage.error.title'),
        message: Utils.Error.formatMessage(error.message),
      })
    }
  }, [currentMemo, refetchMe, setMemo])

  return (
    <Stack.Navigator
      headerMode="screen"
      screenOptions={{
        header: (props) => <GenericHeader {...props} hideBackButton />,
      }}
    >
      <Stack.Screen
        name={Routes.MemoSetupRoot}
        options={{
          title: 'Mnemonic Phrase',
        }}
      >
        {(props) => (
          <SafeAreaView backgroundColor="backgroundSecondary" bottom>
            <SignUpMemoScreen {...props} onFinish={handleMemoFinish} />
          </SafeAreaView>
        )}
      </Stack.Screen>

      <Stack.Screen
        name={Routes.MemoSetupConfirm}
        options={{
          header: (props) => (
            <GenericHeader
              {...props}
              onBack={() => {
                navigation.navigate(Routes.MemoSetupRoot)
              }}
            />
          ),
          title: 'Confirm Phrase',
        }}
      >
        {(props) => (
          <SafeAreaView bottom>
            <CheckMemoScreen {...props} ref={checkMemoScreenRef} onFinish={handleCheckMemoFinish} />
          </SafeAreaView>
        )}
      </Stack.Screen>
    </Stack.Navigator>
  )
}

export default MemoSetupNavigator
