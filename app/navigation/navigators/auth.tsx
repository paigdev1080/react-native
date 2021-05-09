import React, { ElementRef, useCallback, useRef, useState } from 'react'
import { useMutation } from '@apollo/client'
import { useNavigation } from '@react-navigation/native'
import { createStackNavigator, StackNavigationProp } from '@react-navigation/stack'

import join from 'lodash/join'

import signUpMutation from 'graphql/mutations/signUp.graphql'

import { Routes } from 'constants/navigation'

import t from 'services/i18n'
import { SafeAreaView } from 'services/safeArea'
import { set } from 'services/store/session'
import { useUserInfo } from 'services/store/userInfo'
import { showError } from 'services/toast'

import Utils from 'utils'

import {
  CheckMemoScreen,
  ResetPasswordDoneScreen,
  ResetPasswordScreen,
  SetupNewPasswordScreen,
  SetupPasswordScreen,
  SignInScreen,
  SignUpDoneScreen,
  SignUpMemoScreen,
  SignUpScreen,
  WelcomeScreen,
} from 'screens'

import { GenericHeader } from 'components/headers'
import { Column } from 'components/ui'

const Stack = createStackNavigator()

function AuthNavigator() {
  const checkMemoScreenRef = useRef<ElementRef<typeof CheckMemoScreen>>(null)

  const [login, setLogin] = useState<string | undefined>(undefined)
  const [pin, setPin] = useState<string | undefined>(undefined)
  const [memo, setMemo] = useState<string[] | undefined>(undefined)

  const navigation = useNavigation<StackNavigationProp<any>>()
  const [signUp] = useMutation(signUpMutation)
  const { savePIN } = useUserInfo()

  const handleWelcomeScreenSignUp = useCallback(() => {
    navigation.navigate(Routes.SignUp)
  }, [navigation])

  const handleSignUpScreenSignIn = useCallback(() => {
    navigation.replace(Routes.Welcome)
  }, [navigation])

  const handleSignUpScreenFinish = useCallback(
    (result) => {
      setLogin(result.login)
      setPin(result.pin)
      navigation.navigate(Routes.SignUpMemo)
    },
    [navigation],
  )

  const handleSignInScreenFinish = useCallback((result) => {
    set(result)
  }, [])

  const handleResetPasswordScreenFinish = useCallback(
    (ok: boolean) => {
      if (ok) navigation.navigate(Routes.ResetPasswordDone)
    },
    [navigation],
  )

  const handleResetPasswordScreenSignIn = useCallback(() => {
    navigation.navigate(Routes.SignIn)
  }, [navigation])

  const handleSetupNewPasswordScreenFinish = useCallback(
    (ok: boolean) => {
      if (ok) navigation.navigate(Routes.SignIn)
    },
    [navigation],
  )

  const handleSignUpMemoFinish = useCallback(
    (newMemo) => {
      setMemo(newMemo)
      navigation.navigate(Routes.SignUpMemoConfirm, { memo: newMemo })
    },
    [navigation],
  )

  const handleCheckMemoFinish = useCallback(async () => {
    if (!memo) return

    try {
      checkMemoScreenRef.current?.setLoading(true)

      const result = await signUp({
        variables: { login, pin, memo: join(memo, ' '), withRefresh: true },
      })

      setLogin(undefined)
      setPin(undefined)
      setMemo(undefined)

      await savePIN(pin)
      set(result?.data?.signUp)
    } catch (error) {
      checkMemoScreenRef.current?.setLoading(false)
      showError({
        title: t('common.toastMessage.error.title'),
        message: Utils.Error.formatMessage(error.message),
      })
    }
  }, [login, memo, pin, savePIN, signUp])

  return (
    <Column stretch>
      <Stack.Navigator
        headerMode="screen"
        screenOptions={{
          header: (props) => <GenericHeader {...props} />,
        }}
      >
        <Stack.Screen name={Routes.Welcome} options={{ headerShown: false }}>
          {(props) => (
            <WelcomeScreen {...props} onSignInFinish={set} onSignUp={handleWelcomeScreenSignUp} />
          )}
        </Stack.Screen>

        <Stack.Screen
          name={Routes.SignUp}
          options={{
            header: (props) => (
              <GenericHeader
                {...props}
                colorless
                onBack={() => {
                  navigation.navigate(Routes.Welcome)
                }}
              />
            ),
          }}
        >
          {(props) => (
            <SafeAreaView bottom>
              <SignUpScreen
                {...props}
                onFinish={handleSignUpScreenFinish}
                onSignIn={handleSignUpScreenSignIn}
              />
            </SafeAreaView>
          )}
        </Stack.Screen>

        <Stack.Screen
          name={Routes.SignUpMemo}
          options={{
            header: (props) => (
              <GenericHeader
                {...props}
                onBack={() => {
                  navigation.navigate(Routes.SignUp)
                }}
              />
            ),
            title: 'Mnemonic Phrase',
          }}
        >
          {(props) => (
            <SafeAreaView bottom>
              <SignUpMemoScreen {...props} onFinish={handleSignUpMemoFinish} />
            </SafeAreaView>
          )}
        </Stack.Screen>

        <Stack.Screen
          name={Routes.SignUpMemoConfirm}
          options={{
            header: (props) => (
              <GenericHeader
                {...props}
                onBack={() => {
                  navigation.navigate(Routes.SignUpMemo)
                }}
              />
            ),
            title: 'Confirm Phrase',
          }}
        >
          {(props) => (
            <SafeAreaView bottom>
              <CheckMemoScreen
                {...props}
                ref={checkMemoScreenRef}
                onFinish={handleCheckMemoFinish}
              />
            </SafeAreaView>
          )}
        </Stack.Screen>

        <Stack.Screen name={Routes.SignUpDone}>{() => <SignUpDoneScreen />}</Stack.Screen>

        <Stack.Screen
          name={Routes.SignIn}
          options={{
            header: (props) => (
              <GenericHeader
                {...props}
                colorless
                onBack={() => {
                  navigation.navigate(Routes.Welcome)
                }}
              />
            ),
          }}
        >
          {(props) => <SignInScreen {...props} onFinish={handleSignInScreenFinish} />}
        </Stack.Screen>

        <Stack.Screen name={Routes.SetupPassword}>
          {(props) => <SetupPasswordScreen {...props} />}
        </Stack.Screen>

        <Stack.Screen name={Routes.ResetPassword}>
          {(props) => (
            <ResetPasswordScreen
              {...props}
              onFinish={handleResetPasswordScreenFinish}
              onSignIn={handleResetPasswordScreenSignIn}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name={Routes.ResetPasswordDone}>
          {() => <ResetPasswordDoneScreen />}
        </Stack.Screen>

        <Stack.Screen name={Routes.SetupNewPassword}>
          {(props) => (
            <SetupNewPasswordScreen {...props} onFinish={handleSetupNewPasswordScreenFinish} />
          )}
        </Stack.Screen>
      </Stack.Navigator>
    </Column>
  )
}

export default AuthNavigator
