import React, { ElementRef, useCallback, useRef, useState } from 'react'
import { useMutation } from '@apollo/client'
import { useNavigation } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'

import changePinMutation from 'graphql/mutations/changePin.graphql'

import { Routes } from 'constants/navigation'

import t, { useScopedI18n } from 'services/i18n'
import { SafeAreaView } from 'services/safeArea'
import { useUserInfo } from 'services/store/userInfo'
import { showError, showSuccess } from 'services/toast'

import Utils from 'utils'

import { PINScreen } from 'screens'

import { GenericHeader } from 'components/headers'

const Stack = createStackNavigator()

function ChangePINNavigator() {
  const pinScreenRef = useRef<ElementRef<typeof PINScreen>>(null)
  const newPINScreenRef = useRef<ElementRef<typeof PINScreen>>(null)
  const confirmPINScreenRef = useRef<ElementRef<typeof PINScreen>>(null)
  const [currentPIN, setCurrentPIN] = useState<string | undefined>(undefined)
  const [newPIN, setNewPIN] = useState<string | undefined>(undefined)
  const [changePin] = useMutation(changePinMutation)
  const navigation = useNavigation()

  const s = useScopedI18n('navigator.changePIN')
  const { checkPIN, savePIN } = useUserInfo()

  const handlePINFinish = useCallback(
    async (pin) => {
      pinScreenRef.current?.setLoading(true)
      const correct = await checkPIN(pin)
      if (!correct) {
        pinScreenRef.current?.reset()
        pinScreenRef.current?.setLoading(false)

        showError({
          title: s('error.incorrectPIN.title'),
          message: s('error.incorrectPIN.message'),
        })

        return
      }

      setCurrentPIN(pin)
      navigation.navigate(Routes.ChangePINNew)
    },
    [checkPIN, navigation, s],
  )

  const handleNewPINFinish = useCallback(
    (pin) => {
      setNewPIN(pin)
      newPINScreenRef.current?.reset()
      navigation.navigate(Routes.ChangePINConfirm)
    },
    [navigation],
  )

  const handleConfirmPINFinish = useCallback(
    async (pin) => {
      if (!currentPIN || !newPIN) return

      if (pin !== newPIN) {
        confirmPINScreenRef.current?.reset()

        showError({
          title: s('error.incorrectConfirmPIN.title'),
          message: s('error.incorrectConfirmPIN.message'),
        })
      }

      try {
        confirmPINScreenRef.current?.setLoading(true)

        await changePin({
          variables: {
            pin: currentPIN,
            newPin: newPIN,
          },
        })
        await savePIN(newPIN)

        showSuccess({ title: s('phrase.success'), message: s('phrase.pinChanged') })
        navigation.goBack()
      } catch (error: any) {
        confirmPINScreenRef.current?.setLoading(false)
        showError({
          title: t('common.toastMessage.error.title'),
          message: Utils.Error.formatMessage(error.message),
        })
      }
    },
    [changePin, currentPIN, navigation, newPIN, s, savePIN],
  )

  return (
    <Stack.Navigator
      headerMode="screen"
      screenOptions={{
        header: (props) => <GenericHeader {...props} onBack={navigation.goBack} />,
      }}
    >
      <Stack.Screen
        name={Routes.ChangePINRoot}
        options={{
          title: s('screen.pin.title'),
        }}
      >
        {(props) => (
          <SafeAreaView bottom>
            <PINScreen
              {...props}
              info={s('screen.pin.phrase.info')}
              ref={pinScreenRef}
              title={s('screen.pin.phrase.enterPIN')}
              onFinish={handlePINFinish}
            />
          </SafeAreaView>
        )}
      </Stack.Screen>

      <Stack.Screen
        name={Routes.ChangePINNew}
        options={{
          title: s('screen.newPIN.title'),
        }}
      >
        {(props) => (
          <SafeAreaView bottom>
            <PINScreen
              {...props}
              info={s('screen.newPIN.phrase.info')}
              ref={newPINScreenRef}
              title={s('screen.newPIN.phrase.enterPIN')}
              onFinish={handleNewPINFinish}
            />
          </SafeAreaView>
        )}
      </Stack.Screen>

      <Stack.Screen
        name={Routes.ChangePINConfirm}
        options={{
          title: s('screen.confirmPIN.title'),
          header: (props) => (
            <GenericHeader
              {...props}
              onBack={() => {
                navigation.navigate(Routes.ChangePINNew)
              }}
            />
          ),
        }}
      >
        {(props) => (
          <SafeAreaView bottom>
            <PINScreen
              {...props}
              ref={confirmPINScreenRef}
              title={s('screen.confirmPIN.phrase.enterPIN')}
              onFinish={handleConfirmPINFinish}
            />
          </SafeAreaView>
        )}
      </Stack.Screen>
    </Stack.Navigator>
  )
}

export default ChangePINNavigator
