import ServicesConfig from 'config/services'

export enum Routes {
  AuthNavigator = 'AuthNavigator',
  Welcome = 'Welcome',
  SignIn = 'SignIn',
  SignUp = 'SignUp',
  SignUpDone = 'SignUpDone',
  SetupPassword = 'SetupPassword',
  SetupNewPassword = 'SetupNewPassword',
  ResetPassword = 'ResetPassword',
  ResetPasswordDone = 'ResetPasswordDone',

  OnboardingNavigator = 'OnboardingNavigator',
  SetupProfile = 'SetupProfile',

  MainNavigator = 'MainNavigator',

  TabsNavigator = 'TabsNavigator',

  ChatNavigator = 'ChatNavigator',
  Chat = 'Chat',

  HomeNavigator = 'HomeNavigator',
  Home = 'HomeNavigator',

  EditProfileNavigator = 'EditProfileNavigator',
  EditProfile = 'EditProfile',
}

export const LINKING = {
  prefixes: ServicesConfig.linkingPrefixes,
  config: {
    screens: {
      [Routes.AuthNavigator]: {
        initialRouteName: Routes.Welcome,
        screens: {
          [Routes.SetupPassword]: 'auth/confirm-email',
          [Routes.SetupNewPassword]: 'auth/change-email-password',
        },
      },
    },
  },
}
