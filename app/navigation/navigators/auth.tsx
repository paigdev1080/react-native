import { useNavigation } from '@react-navigation/native'
import { createStackNavigator, StackNavigationProp } from '@react-navigation/stack'
import React, { useCallback } from 'react'

import { Routes } from 'constants/navigation'

import { getColor, useTheme } from 'services/theme'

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

import { AuthFooter } from 'components/footers'
import { BrandedHeader } from 'components/headers'
import { Column } from 'components/ui'

const Stack = createStackNavigator<AuthStackParamList>()

function AuthNavigator() {
  const theme = useTheme()
  const navigation = useNavigation<StackNavigationProp<AuthStackParamList>>()

  const handleWelcomeScreenSignUp = useCallback(() => {
    navigation.navigate(Routes.SignUp)
  }, [navigation])

  const handleWelcomeScreenSignIn = useCallback(() => {
    navigation.navigate(Routes.SignIn)
  }, [navigation])

  const handleSignUpScreenSignIn = useCallback(
    (email) => {
      navigation.replace(Routes.SignIn, { email })
    },
    [navigation],
  )

  const handleSignUpScreenFinish = useCallback(
    (ok: boolean) => {
      if (ok) navigation.navigate(Routes.SignUpDone)
    },
    [navigation],
  )

  const handleSignInScreenSignUp = useCallback(
    (email) => {
      navigation.replace(Routes.SignUp, { email })
    },
    [navigation],
  )

  const handleSignInScreenResetPassword = useCallback(
    (email) => {
      navigation.navigate(Routes.ResetPassword, { email })
    },
    [navigation],
  )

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
          cardStyle: {
            backgroundColor: getColor('background')({ theme }),
          },
          header: () => <BrandedHeader />,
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

        <Stack.Screen name={Routes.SignUp}>
          {(props) => (
            <SignUpScreen
              {...props}
              onFinish={handleSignUpScreenFinish}
              onSignIn={handleSignUpScreenSignIn}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name={Routes.SignUpDone}>{() => <SignUpDoneScreen />}</Stack.Screen>

        <Stack.Screen name={Routes.SignIn}>
          {(props) => (
            <SignInScreen
              {...props}
              onResetPassword={handleSignInScreenResetPassword}
              onSignUp={handleSignInScreenSignUp}
            />
          )}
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

      <AuthFooter />
    </Column>
  )
}

export default AuthNavigator
