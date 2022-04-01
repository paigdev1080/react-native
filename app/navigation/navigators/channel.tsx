import React, { useCallback, useRef } from 'react'
import { Linking } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'

import { Routes } from 'constants/navigation'
import { ChatChannelKind } from 'constants/values'

import t from 'services/i18n'
import { SafeAreaView } from 'services/safeArea'

import Utils from 'utils'

import {
  ChannelExpelledUsersScreen,
  ChannelSearchScreen,
  MessageAttachmentsScreen,
  UserGroupMembersScreen,
  UserSearchScreen,
  WebScreen,
} from 'screens'
import ChannelScreen from 'screens/Channel'
import ChannelInfoScreen from 'screens/ChannelInfo'
import EditChannelInfoScreen from 'screens/EditChannelInfo'

import { MessageAttachmentsHeader, RichTextHeader, UtilityHeader } from 'components/headers'
import ChannelInfoHeader from 'components/headers/ChannelInfo'
import { ConversationHeader, MainHeader } from 'components/new/headers'

const Stack = createStackNavigator()

// TODO: way too many useless screens here
function ChannelNavigator({ route }) {
  const currentChannelIdRef = useRef<string | undefined>(undefined) // TODO: temp solution

  const navigation = useNavigation()

  const handleConversationRequestCoins = useCallback(
    (channelId) => {
      navigation.navigate(Routes.RequestCoinsNavigator, {
        screen: Routes.RequestCoinsRoot,
        params: { channelId },
      })
    },
    [navigation],
  )

  const handleConversationSendCoins = useCallback(
    (channelId) => {
      navigation.navigate(Routes.SendCoinsNavigator, {
        screen: Routes.SendCoinsRoot,
        params: { channelId },
      })
    },
    [navigation],
  )

  const handleConversationSystemMessageAction = useCallback(
    (message) => {
      // NOTE: no chat message by id query at the moment. so passing the object instead of id
      navigation.navigate(Routes.SystemMessageNavigator, {
        screen: Routes.SystemMessageRoot,
        params: { message },
      })
      // --
    },
    [navigation],
  )

  const handleConversationMessageAttachmentsPresent = useCallback(
    (message: Api.ChatMessage, attachment?: Api.ChatAttachment) => {
      navigation.navigate(Routes.ConversationMessageAttachments, {
        messageId: message.id,
        attachmentId: attachment?.id,
      })
    },
    [navigation],
  )

  const handleConversationURLPresent = useCallback(
    (url) => {
      if (Utils.Navigation.isUniversalLink(url)) {
        Linking.openURL(Utils.Navigation.replaceUniversalLinkWithDeep(url)).then()
        return
      }

      navigation.navigate(Routes.ConversationWeb, { uri: url })
    },
    [navigation],
  )

  const handleMessageAttachmentsAllDeleted = useCallback(
    (message: Api.ChatMessage) => {
      navigation.navigate(Routes.Conversation, { channelId: message.channelId })
    },
    [navigation],
  )

  const handleChannelMembersOpen = useCallback(
    (channelId) => {
      currentChannelIdRef.current = channelId
      navigation.navigate(Routes.ChannelMembers, { channelId })
    },
    [navigation],
  )

  const handleChannelMembersSearch = useCallback(() => {
    navigation.navigate(Routes.ChannelUserSearch)
  }, [navigation])

  const handleChannelExpelledUsersOpen = useCallback(
    (channelId) => {
      navigation.navigate(Routes.ChannelExpelledUsers, { channelId })
    },
    [navigation],
  )

  const handleChannelSearchPick = useCallback(
    (channel: Api.ChatChannel) => {
      if (channel.kind === ChatChannelKind.Broadcast) {
        navigation.navigate(Routes.ChannelNavigator, {
          screen: Routes.Channel,
          params: { channelId: channel.id },
        })
      } else {
        navigation.navigate(Routes.ConversationNavigator, {
          screen: Routes.Conversation,
          params: { channelId: channel?.id },
        })
      }
    },
    [navigation],
  )

  const handleUserSearchPick = useCallback(
    ({ user }) => {
      navigation.navigate(Routes.ChannelMembers, {
        user,
        channelId: currentChannelIdRef.current,
      })
    },
    [navigation],
  )

  const handleChannelDelete = useCallback(() => {
    navigation.navigate(Routes.ChatNavigator, {
      screen: Routes.Chat,
    })
  }, [navigation])

  const handleHeaderProfileOpen = useCallback(
    ({ channelId }: { channelId: string }) => {
      navigation.navigate(Routes.ChannelInfo, {
        channelId,
      })
    },
    [navigation],
  )

  const handleChannelClose = useCallback(() => {
    navigation.navigate(Routes.ChatNavigator)
  }, [navigation])

  return (
    <Stack.Navigator headerMode="screen" screenOptions={{}}>
      <Stack.Screen
        name={Routes.Channel}
        options={{
          title: t('screen.channel.title'),
          header: (props) => (
            <ConversationHeader
              {...props}
              channelId={route.params?.params?.channelId}
              onProfileOpen={handleHeaderProfileOpen}
            />
          ),
        }}
      >
        {(props) => (
          <ChannelScreen
            {...props}
            onMessageAttachmentsPresent={handleConversationMessageAttachmentsPresent}
            onRequestCoins={handleConversationRequestCoins}
            onSendCoins={handleConversationSendCoins}
            onShouldClose={handleChannelClose}
            onSystemMessageAction={handleConversationSystemMessageAction}
            onURLPresent={handleConversationURLPresent}
          />
        )}
      </Stack.Screen>

      <Stack.Screen
        name={Routes.ChannelInfo}
        options={{
          header: (props) => <ChannelInfoHeader {...props} channelId={route.params?.channelId} />,
        }}
      >
        {(props) => (
          <ChannelInfoScreen
            {...props}
            channelId={route.params?.channelId}
            onExpelledUsersOpen={handleChannelExpelledUsersOpen}
            onMembersOpen={handleChannelMembersOpen}
          />
        )}
      </Stack.Screen>

      <Stack.Screen
        name={Routes.EditChannelInfo}
        options={{
          header: (props) => <MainHeader {...props} />,
          title: 'Channel settings',
        }}
      >
        {(props) => <EditChannelInfoScreen {...props} onChannelDelete={handleChannelDelete} />}
      </Stack.Screen>

      <Stack.Screen
        name={Routes.ChannelMembers}
        options={{
          header: (props) => <RichTextHeader {...props} />,
          title: 'Members',
        }}
      >
        {(props) => <UserGroupMembersScreen {...props} onSearch={handleChannelMembersSearch} />}
      </Stack.Screen>

      <Stack.Screen
        name={Routes.ChannelExpelledUsers}
        options={{
          header: (props) => <MainHeader {...props} />,
          title: 'Removed members',
        }}
      >
        {(props) => <ChannelExpelledUsersScreen {...props} />}
      </Stack.Screen>

      <Stack.Screen
        name={Routes.ChannelSearch}
        options={{
          header: (props) => <UtilityHeader {...props} />,
        }}
      >
        {(props) => <ChannelSearchScreen {...props} onPick={handleChannelSearchPick} />}
      </Stack.Screen>

      <Stack.Screen
        name={Routes.ChannelUserSearch}
        options={{
          header: (props) => <UtilityHeader {...props} />,
        }}
      >
        {(props) => <UserSearchScreen {...props} onPick={handleUserSearchPick} />}
      </Stack.Screen>

      <Stack.Screen
        name={Routes.ConversationMessageAttachments}
        options={{
          header: (props) => (
            <MessageAttachmentsHeader {...props} channelId={route.params?.params?.channelId} />
          ),
        }}
      >
        {(props) => (
          <SafeAreaView backgroundColor="backgroundOverlay" bottom>
            <MessageAttachmentsScreen
              {...props}
              onAllAttachmentsDeleted={handleMessageAttachmentsAllDeleted}
            />
          </SafeAreaView>
        )}
      </Stack.Screen>

      <Stack.Screen
        name={Routes.ConversationWeb}
        options={{ header: (props) => <MainHeader {...props} /> }}
      >
        {(props) => (
          <SafeAreaView bottom>
            <WebScreen {...props} />
          </SafeAreaView>
        )}
      </Stack.Screen>
    </Stack.Navigator>
  )
}

export default ChannelNavigator
