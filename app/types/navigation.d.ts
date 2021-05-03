import { NavigatorScreenParams } from '@react-navigation/native'

import { Routes } from 'constants/navigation'

// THIS IS BULLSHIIIIT !@!!!!
declare global {
  type AuthStackParamList = {
    [Routes.Welcome]: undefined
    [Routes.SignIn]:
      | undefined
      | {
          email: string | undefined
        }
    [Routes.SignUp]:
      | undefined
      | {
          email: string | undefined
        }
    [Routes.SignUpDone]: undefined
    [Routes.SetupPassword]: {
      token: string
    }
    [Routes.SetupNewPassword]: {
      token: string
    }
    [Routes.ResetPassword]: {
      email: string
    }
    [Routes.ResetPasswordDone]: undefined
  }

  type OnboardingStackParamList = {
    [Routes.OnboardingNavigator]: undefined
    [Routes.SetupProfile]: undefined
  }

  type EditProfileStackParamList = {
    [Routes.EditProfile]: undefined
  }

  type ChatStackParamList = {
    [Routes.Chat]: undefined
  }

  type HomeStackParamList = {
    [Routes.Home]: undefined
  }

  type TabsStackParamList = {
    [Routes.ChatNavigator]: NavigatorScreenParams<ChatStackParamList>
    [Routes.HomeNavigator]: NavigatorScreenParams<HomeStackParamList>
  }

  type MainStackParamList = {
    [Routes.TabsNavigator]: undefined
    [Routes.EditProfileNavigator]: undefined
  }

  type MainStackParamList = {
    [Routes.TabsNavigator]: undefined
  }

  type RootStackParamList = {
    [Routes.AuthNavigator]: NavigatorScreenParams<AuthStackParamList>
    [Routes.MainNavigator]: NavigatorScreenParams<MainStackParamList>
    [Routes.OnboardingNavigator]: NavigatorScreenParams<OnboardingStackParamList>
    [Routes.EditProfileNavigator]: undefined
  }
}
