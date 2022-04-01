import ServicesConfig from 'config/services'

export enum Routes {
  AuthNavigator = 'AuthNavigator',
  Welcome = 'Welcome',
  SignUp = 'SignUp',
  SignUpDone = 'SignUpDone',
  SignUpMemo = 'SignUpMemo',
  SignUpMemoConfirm = 'SignUpMemoConfirm',
  ResetPassword = 'ResetPassword',
  ResetPasswordDone = 'ResetPasswordDone',
  MemoRestore = 'MemoRestore',
  RootLoading = 'RootLoading',
  RootMaintenance = 'RootMaintenance',

  OnboardingNavigator = 'OnboardingNavigator',
  SetupProfile = 'SetupProfile',

  MainNavigator = 'MainNavigator',

  TabsNavigator = 'TabsNavigator',

  ChatNavigator = 'ChatNavigator',
  Chat = 'Chat',
  CreateConversation = 'CreateConversation',
  CreateChannel = 'CreateChannel',
  ChannelSettings = 'ChannelSettings',
  ChannelNavigator = 'ChannelNavigator',
  Channel = 'Channel',
  ChannelInfo = 'ChannelInfo',
  EditChannelInfo = 'EditChannelInfo',
  ChannelMembers = 'ChannelMembers',
  ChannelSearch = 'ChannelSearch',
  ChannelUserSearch = 'ChannelUserSearch',
  ChannelExpelledUsers = 'ChannelExpelledUsers',

  CreateGroup = 'CreateGroup',
  CreateGroupMembers = 'CreateGroupMembers',
  GroupNavigator = 'GroupNavigator',

  ConversationNavigator = 'ConversationNavigator',
  Conversation = 'Conversation',
  ConversationMessageAttachments = 'ConversationMessageAttachments',
  ConversationWeb = 'ConversationWeb',

  ContactNavigator = 'ContactNavigator',
  Contacts = 'Contacts',
  Contact = 'Contact',
  UserSearch = 'UserSearch',
  UserProfile = 'UserProfile',
  UserGroupProfile = 'UserGroupProfile',
  UserGroupMembers = 'UserGroupMembers',
  EditUserGroup = 'EditUserGroup',
  Attachments = 'Attachments',
  Web = 'Web',

  WalletNavigator = 'WalletNavigator',
  Wallet = 'Wallet',
  WalletInfo = 'WalletInfo',
  WalletAdd = 'WalletAdd',

  DeFiNavigator = 'DeFiNavigator',
  DeFi = 'DeFi',
  DeFiSwap = 'DeFiSwap',
  DeFiWalletStatus = 'DeFiWalletStatus',
  DeFiDetail = 'DeFiDetail',
  DeFiStake = 'DeFiStake',
  DeFiStakeWithdraw = 'DeFiStakeWithdraw',
  DeFiStakeWithdrawConfirmation = 'DeFiStakeWithdrawConfirmation',

  SettingsNavigator = 'SettingsNavigator',
  Settings = 'Settings',

  HomeNavigator = 'HomeNavigator',
  Home = 'HomeNavigator',

  EditProfileNavigator = 'EditProfileNavigator',
  EditProfile = 'EditProfile',
  EditStatus = 'EditStatus',

  SendCoinsNavigator = 'SendCoinsNavigator',
  SendCoinsRoot = 'SendCoinsRoot',
  SendCoinsTransactionSetup = 'SendCoinsTransactionSetup',
  SendCoinsWallets = 'SendCoinsWallets',
  SendCoinsContacts = 'SendCoinsContacts',
  SendCoinsConfirmPIN = 'SendCoinsConfirmPIN',
  SendCoinsTransaction = 'SendCoinsTransaction',
  SendCoinsWalletAdd = 'SendCoinsWalletAdd',

  RequestCoinsNavigator = 'RequestCoinsNavigator',
  RequestCoinsRoot = 'RequestCoinsRoot',
  RequestCoinsWallets = 'RequestCoinsWallets',
  RequestCoinsContacts = 'RequestCoinsContacts',
  RequestCoinsWalletAdd = 'RequestCoinsWalletAdd',

  TransactionDetailNavigator = 'TransactionDetailNavigator',
  TransactionDetailRoot = 'TransactionDetailRoot',

  RequestDetailNavigator = 'RequestDetailNavigator',
  RequestDetailRoot = 'RequestDetailRoot',

  SystemMessageNavigator = 'SystemMessageNavigator',
  SystemMessageRoot = 'SystemMessageRoot',

  AboutNavigator = 'AboutNavigator',
  AboutRoot = 'AboutRoot',
  AboutApp = 'AboutApp',
  AboutTermsOfService = 'AboutTermsOfService',
  AboutPrivacy = 'AboutPrivacy',

  ChangePINNavigator = 'ChangePINNavigator',
  ChangePINRoot = 'ChangePINRoot',
  ChangePINNew = 'ChangePINNew',
  ChangePINConfirm = 'ChangePINConfirm',

  MemoSetupNavigator = 'MemoSetupNavigator',
  MemoSetupRoot = 'MemoSetupRoot',
  MemoSetupConfirm = 'MemoSetupConfirm',

  AppGuideNavigator = 'AppGuideNavigator',
  AppGuide = 'AppGuide',

  ChannelJoinNavigator = 'ChannelJoinNavigator',
  ChannelJoinRoot = 'ChannelJoinRoot',

  SecurityPrivacyNavigator = 'SecurityPrivacyNavigator',
  SecurityPrivacyRoot = 'SecurityPrivacyRoot',
  SecurityPrivacyBlocked = 'SecurityPrivacyBlocked',
}

export enum DeepRoutes {
  ChannelToken = 'channel-token',
}

export const LINKING = {
  prefixes: ServicesConfig.linkingPrefixes,
  config: {
    screens: {
      [Routes.ChannelJoinNavigator]: {
        screens: {
          [Routes.ChannelJoinRoot]: {
            path: `${DeepRoutes.ChannelToken}/:token`,
          },
        },
      },
    },
  },
}
