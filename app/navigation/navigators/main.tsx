import React, { useCallback, useEffect, useState } from 'react'
import { useNavigation } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'

import { NotificationEvent } from 'constants/enums'
import { Routes } from 'constants/navigation'

import { useApp } from 'services/app'
import ChatManager from 'services/chat'
import t from 'services/i18n'
import MessageManager from 'services/message'
import NotificationManager from 'services/NotificationManager'
import { SafeAreaView } from 'services/safeArea'
import { useWalletConnect } from 'services/walletconnect'

import { useOneSignal } from 'hooks'

import { LogoutCoordinator } from 'coordinators'

import {
  AttachmentsScreen,
  BlockedScreen,
  ChannelSettingsScreen,
  CreateChannelScreen,
  CreateConversationScreen,
  DeFiDetailScreen,
  DeFiStakeDepositScreen,
  DeFiStakeScreen,
  DeFiStakeWithdrawScreen,
  DeFiSwapScreen,
  DeFiWalletStatusScreen,
  PrivacyScreen,
  UserGroupMembersScreen,
  UserGroupProfileScreen,
  UserProfileScreen,
  UserSearchScreen,
  WalletAddScreen,
  WebScreen,
} from 'screens'
// TODO: move this modal to a proper location
import CancelStakeModal from 'screens/DeFiStake/Modals/CancelStakeModal'

// --
import {
  DeFiDetailHeader,
  DeFiStakeHeader,
  GenericHeader,
  RichTextHeader,
  UserGroupProfileHeader,
  UserProfileHeader,
  UtilityHeader,
} from 'components/headers'

import AboutNavigator from './about'
import ChangePINNavigator from './changePIN'
import ChannelNavigator from './channel'
import ConversationNavigator from './conversation'
import EditProfileNavigator from './editProfile'
import RequestCoinsNavigator from './requestCoins'
import RequestDetailNavigator from './requestDetail'
import SendCoinsNavigator from './sendCoins'
import SystemMessageNavigator from './systemMessage'
import TabsNavigator from './tabs'
import TransactionDetailNavigator from './transactionDetail'

const Stack = createStackNavigator()

// TODO: extract all DeFi internal screen to a separate navigator
function MainNavigator() {
  const [cancelStakeModalVisible, setCancelStakeModalVisible] = useState(false)

  const { viewer } = useApp()
  const navigation = useNavigation<any>()
  const { connector, connect, createWalletsIfNeeded } = useWalletConnect()

  useOneSignal({
    userId: viewer?.id,
    onNotificationOpen: (notification) => {
      const data = notification.additionalData as App.NotificationAdditionalData | undefined
      if (!data || !viewer) return

      switch (data.event) {
        case NotificationEvent.MessageCreated:
          navigation.navigate(Routes.ConversationNavigator, {
            screen: Routes.Conversation,
            params: { channelId: data.channelId },
          })
          break
        default:
          break
      }
    },
  })

  // TODO: temp and dirty
  const navigateWithWalletconnectCheck = useCallback(
    async (route, params?: any) => {
      if (connector.connected) {
        navigation.navigate(route, params)
        return
      }

      const accounts = await connect()
      await createWalletsIfNeeded(accounts)
    },
    [connect, connector, createWalletsIfNeeded, navigation],
  )
  // --

  const handleOpenConversation = useCallback(
    (channel?: Api.ChatChannel) => {
      navigation.replace(Routes.ConversationNavigator, {
        screen: Routes.Conversation,
        params: { channelId: channel?.id },
      })
    },
    [navigation],
  )

  const handleOpenChannel = useCallback(
    (channel: Api.ChatChannel) => {
      navigation.popToTop() // TODO: hotfix for completely incorrect navigation structure
      navigation.navigate(Routes.ChannelNavigator, {
        screen: Routes.Channel,
        params: { channelId: channel.id },
      })
    },
    [navigation],
  )

  const handleAttachmentsOpen = useCallback(
    (channelId: string) => {
      navigation.navigate(Routes.Attachments, { channelId })
    },
    [navigation],
  )

  const handleUserProfileDeleteChannel = useCallback(() => {
    navigation.navigate(Routes.ChatNavigator, {
      screen: Routes.Chat,
    })
  }, [navigation])

  const handleUserGroupProfileLeaveChannel = useCallback(() => {
    navigation.navigate(Routes.ChatNavigator, {
      screen: Routes.Chat,
    })
  }, [navigation])

  const handleUserGroupProfileDeleteChannel = useCallback(() => {
    navigation.navigate(Routes.ChatNavigator, {
      screen: Routes.Chat,
    })
  }, [navigation])

  const handleUserGroupProfileShowMembers = useCallback(
    (channelId: string) => {
      navigation.navigate(Routes.UserGroupMembers, { channelId })
    },
    [navigation],
  )

  const handlePrivacyChangePIN = useCallback(() => {
    navigation.navigate(Routes.ChangePINNavigator)
  }, [navigation])

  const handlePrivacyOpenBlocked = useCallback(() => {
    navigation.navigate(Routes.Blocked)
  }, [navigation])

  const handleUserGroupMembersSearch = useCallback(() => {
    navigation.navigate(Routes.UserSearch, { referrer: Routes.UserGroupMembers })
  }, [navigation])

  const handleUserSearchPick = useCallback(
    (result, referrer?: string) => {
      if (referrer && result) {
        navigation.navigate(referrer, result)
      }
    },
    [navigation],
  )

  const handleAttachmentsURLPresent = useCallback(
    (url) => {
      navigation.navigate(Routes.Web, { uri: url })
    },
    [navigation],
  )

  const handleBuyCoin = useCallback(() => {
    navigation.navigate(Routes.DeFiWalletStatus)
  }, [navigation])

  const handleDeFiDetailStake = useCallback(() => {
    navigateWithWalletconnectCheck(Routes.DeFiStake)
  }, [navigateWithWalletconnectCheck])

  const handleDeFiDetailUnstake = useCallback(
    (pool, walletId) => {
      navigateWithWalletconnectCheck(Routes.DeFiStakeWithdraw, {
        pool,
        walletId,
      })
    },
    [navigateWithWalletconnectCheck],
  )

  const handleDeFiDetailURLOpen = useCallback(
    (url: string) => {
      // TODO: duplicate of `handleAttachmentsURLPresent`. refactor
      navigation.navigate(Routes.Web, {
        uri: url,
      })
    },
    [navigation],
  )

  // TEMP
  useEffect(() => {
    // setTimeout(() => {
    //   navigation.navigate(Routes.DeFiStake, {
    //     screen: Routes.DeFi,
    //     // params: { channelId: 'b5811b16-57e9-49e6-bb68-172fda8fa544' },
    //   })
    // }, 250)
  }, [navigation])
  // --

  const handleSetDescription = useCallback(
    (channelName) => {
      navigation.navigate(Routes.ChannelSettings, {
        channelName,
      })
    },
    [navigation],
  )

  const handleCreateChannelFinish = useCallback(
    (data) => {
      navigation.navigate(Routes.ChannelSettings, { data })
    },
    [navigation],
  )

  const handleStakeCancel = useCallback(() => {
    setCancelStakeModalVisible(true)
  }, [])

  const handleStakingCancel = useCallback(() => {
    setCancelStakeModalVisible(false)
    navigation?.goBack()
  }, [navigation])

  return (
    <>
      <Stack.Navigator
        headerMode="screen"
        screenOptions={{
          header: () => null,
        }}
      >
        <Stack.Screen component={TabsNavigator} name={Routes.TabsNavigator} />
        <Stack.Screen component={ConversationNavigator} name={Routes.ConversationNavigator} />
        <Stack.Screen component={ChannelNavigator} name={Routes.ChannelNavigator} />
        <Stack.Screen component={SendCoinsNavigator} name={Routes.SendCoinsNavigator} />
        <Stack.Screen component={RequestCoinsNavigator} name={Routes.RequestCoinsNavigator} />
        <Stack.Screen component={RequestDetailNavigator} name={Routes.RequestDetailNavigator} />
        <Stack.Screen component={EditProfileNavigator} name={Routes.EditProfileNavigator} />
        <Stack.Screen component={SystemMessageNavigator} name={Routes.SystemMessageNavigator} />
        <Stack.Screen
          component={TransactionDetailNavigator}
          name={Routes.TransactionDetailNavigator}
        />
        <Stack.Screen component={AboutNavigator} name={Routes.AboutNavigator} />
        <Stack.Screen component={ChangePINNavigator} name={Routes.ChangePINNavigator} />

        <Stack.Screen
          name={Routes.UserSearch}
          options={{
            header: (props) => <UtilityHeader {...props} />,
          }}
        >
          {(props) => <UserSearchScreen {...props} onPick={handleUserSearchPick} />}
        </Stack.Screen>

        <Stack.Screen
          name={Routes.Privacy}
          options={{
            title: t('screen.privacy.title'),
            header: (props) => <RichTextHeader {...props} />,
          }}
        >
          {(props) => (
            <PrivacyScreen
              {...props}
              onChangePIN={handlePrivacyChangePIN}
              onOpenBlocked={handlePrivacyOpenBlocked}
            />
          )}
        </Stack.Screen>

        <Stack.Screen
          name={Routes.Blocked}
          options={{
            title: t('screen.blocked.title'),
            header: (props) => <RichTextHeader {...props} />,
          }}
        >
          {(props) => <BlockedScreen {...props} />}
        </Stack.Screen>

        <Stack.Screen
          name={Routes.UserProfile}
          options={{
            header: (props) => <UserProfileHeader {...props} />,
          }}
        >
          {(props) => (
            <UserProfileScreen
              {...props}
              onAttachmentsOpen={handleAttachmentsOpen}
              onDeleteChannel={handleUserProfileDeleteChannel}
              onOpenConversation={handleOpenConversation}
            />
          )}
        </Stack.Screen>

        <Stack.Screen
          name={Routes.DeFiSwap}
          options={{
            header: () => null,
          }}
        >
          {(props) => <DeFiSwapScreen {...props} onBuyCoin={handleBuyCoin} />}
        </Stack.Screen>

        <Stack.Screen
          name={Routes.DeFiWalletStatus}
          options={{
            title: t('screen.defiWalletStatus.title'),
            header: (props) => <RichTextHeader {...props} />,
          }}
        >
          {(props) => <DeFiWalletStatusScreen {...props} />}
        </Stack.Screen>

        <Stack.Screen
          name={Routes.DeFiDetail}
          options={{
            header: (props) => <DeFiDetailHeader {...props} />,
          }}
        >
          {(props) => (
            <SafeAreaView bottom>
              <DeFiDetailScreen
                {...props}
                onStake={handleDeFiDetailStake}
                onURLOpen={handleDeFiDetailURLOpen}
                onUnstake={handleDeFiDetailUnstake}
              />
            </SafeAreaView>
          )}
        </Stack.Screen>

        <Stack.Screen
          name={Routes.DeFiStake}
          options={{
            header: (props) => <DeFiStakeHeader {...props} onStakeCancel={handleStakeCancel} />,
          }}
        >
          {(props) => (
            <SafeAreaView bottom>
              <DeFiStakeScreen {...props} onFinish={navigation.goBack} />
            </SafeAreaView>
          )}
        </Stack.Screen>

        <Stack.Screen
          name={Routes.DeFiStakeDeposit}
          options={{ header: (props) => <DeFiStakeHeader {...props} /> }}
        >
          {(props) => (
            <SafeAreaView bottom>
              <DeFiStakeDepositScreen {...props} />
            </SafeAreaView>
          )}
        </Stack.Screen>

        <Stack.Screen
          name={Routes.DeFiStakeWithdraw}
          options={{ header: (props) => <RichTextHeader {...props} />, title: 'Unstake' }}
        >
          {(props) => (
            <SafeAreaView bottom>
              <DeFiStakeWithdrawScreen {...props} onFinish={navigation.goBack} />
            </SafeAreaView>
          )}
        </Stack.Screen>

        <Stack.Screen
          name={Routes.UserGroupProfile}
          options={{
            header: (props) => <UserGroupProfileHeader {...props} />,
          }}
        >
          {(props) => (
            <UserGroupProfileScreen
              {...props}
              onAttachmentsOpen={handleAttachmentsOpen}
              onDeleteChannel={handleUserGroupProfileDeleteChannel}
              onLeaveChannel={handleUserGroupProfileLeaveChannel}
              onShowMembers={handleUserGroupProfileShowMembers}
            />
          )}
        </Stack.Screen>

        <Stack.Screen
          name={Routes.UserGroupMembers}
          options={{
            title: t('screen.userGroupMembers.title'),
            header: (props) => <RichTextHeader {...props} />,
          }}
        >
          {(props) => <UserGroupMembersScreen {...props} onSearch={handleUserGroupMembersSearch} />}
        </Stack.Screen>

        <Stack.Screen
          name={Routes.CreateConversation}
          options={{
            header: (props) => <RichTextHeader {...props} />,
          }}
        >
          {(props) => (
            <CreateConversationScreen {...props} onOpenConversation={handleOpenConversation} />
          )}
        </Stack.Screen>

        <Stack.Screen
          name={Routes.CreateChannel}
          options={{
            header: (props) => <RichTextHeader {...props} />,
            title: 'Create new channel',
          }}
        >
          {(props) => <CreateChannelScreen {...props} onFinish={handleCreateChannelFinish} />}
        </Stack.Screen>

        <Stack.Screen
          name={Routes.ChannelSettings}
          options={{
            header: (props) => <RichTextHeader {...props} />,
            title: 'Channel Settings',
          }}
        >
          {(props) => (
            <SafeAreaView bottom>
              <ChannelSettingsScreen {...props} onFinish={handleOpenChannel} />
            </SafeAreaView>
          )}
        </Stack.Screen>

        <Stack.Screen
          name={Routes.Attachments}
          options={{
            header: (props) => <RichTextHeader {...props} />,
            title: t('screen.attachments.title'),
          }}
        >
          {(props) => (
            <SafeAreaView bottom>
              <AttachmentsScreen {...props} onURLPresent={handleAttachmentsURLPresent} />
            </SafeAreaView>
          )}
        </Stack.Screen>

        <Stack.Screen
          name={Routes.WalletAdd}
          options={{
            header: (props) => <GenericHeader {...props} onBack={navigation.goBack} />,
            title: t('screen.walletAdd.title'),
          }}
        >
          {(props) => (
            <SafeAreaView bottom>
              <WalletAddScreen {...props} onFinish={navigation.goBack} />
            </SafeAreaView>
          )}
        </Stack.Screen>

        <Stack.Screen
          name={Routes.Web}
          options={{
            header: (props) => <RichTextHeader {...props} />,
          }}
        >
          {(props) => (
            <SafeAreaView bottom>
              <WebScreen {...props} />
            </SafeAreaView>
          )}
        </Stack.Screen>
      </Stack.Navigator>

      <LogoutCoordinator />
      <ChatManager />
      <MessageManager />
      <NotificationManager />
      <CancelStakeModal
        visible={cancelStakeModalVisible}
        onAction={handleStakingCancel}
        onClose={() => {
          setCancelStakeModalVisible(false)
        }}
      />
    </>
  )
}

export default MainNavigator
