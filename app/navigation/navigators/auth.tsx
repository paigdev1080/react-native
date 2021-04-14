import React, { useCallback } from 'react'
import { Platform } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { createStackNavigator, StackNavigationProp } from '@react-navigation/stack'

import { Routes } from 'constants/navigation'

import { set } from 'services/store/session'

import {
  ResetPasswordDoneScreen,
  ResetPasswordScreen,
  SetupNewPasswordScreen,
  SetupPasswordScreen,
  SignInScreen,
  SignUpDoneScreen,
  SignUpScreen,
  WelcomeScreen,
} from 'screens'

import { GenericHeader } from 'components/headers'
import { Column } from 'components/ui'

const Stack = createStackNavigator()

function AuthNavigator() {
  const navigation = useNavigation<StackNavigationProp<any>>()

  const handleWelcomeScreenSignUp = useCallback(() => {
    navigation.navigate(Routes.SignUp)
  }, [navigation])

  const handleWelcomeScreenSignIn = useCallback(() => {
    navigation.navigate(Routes.SignIn)
  }, [navigation])

  // const handleSignUpScreenSignIn = useCallback(
  //   (email) => {
  //     navigation.replace(Routes.SignIn, { email })
  //   },
  //   [navigation],
  // )

  const handleSignUpScreenFinish = useCallback((result) => {
    set(result)
  }, [])

  const handleSignInScreenFinish = useCallback((result) => {
    console.log('auth', Platform.OS, result.accessToken)
    set(result)
  }, [])

  // const handleSignInScreenSignUp = useCallback(
  //   (email) => {
  //     navigation.replace(Routes.SignUp, { email })
  //   },
  //   [navigation],
  // )
  //
  // const handleSignInScreenResetPassword = useCallback(
  //   (email) => {
  //     navigation.navigate(Routes.ResetPassword, { email })
  //   },
  //   [navigation],
  // )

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
            <WelcomeScreen
              {...props}
              onSignIn={handleWelcomeScreenSignIn}
              onSignUp={handleWelcomeScreenSignUp}
            />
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
          {(props) => <SignUpScreen {...props} onFinish={handleSignUpScreenFinish} />}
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
