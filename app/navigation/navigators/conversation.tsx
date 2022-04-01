import React, { useCallback } from 'react'
import { Linking } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'

import { Routes } from 'constants/navigation'

import t from 'services/i18n'
import { SafeAreaView } from 'services/safeArea'

import Utils from 'utils'

import { ConversationScreen, MessageAttachmentsScreen, WebScreen } from 'screens'

import { MessageAttachmentsHeader } from 'components/headers'
import { ConversationHeader, MainHeader } from 'components/new/headers'

const Stack = createStackNavigator()

function ConversationNavigator({ route }) {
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

  const handleHeaderProfileOpen = useCallback(
    ({ userId, channelId, isGroup }: { userId?: string; channelId: string; isGroup: boolean }) => {
      if (isGroup) {
        navigation.navigate(Routes.UserGroupProfile, { channelId })
      } else {
        navigation.navigate(Routes.UserProfile, { userId, channelId })
      }
    },
    [navigation],
  )

  const handleConversationClose = useCallback(() => {
    navigation.navigate(Routes.ChatNavigator)
  }, [navigation])

  return (
    <Stack.Navigator
      headerMode="float"
      screenOptions={{
        header: (props) => (
          <ConversationHeader
            {...props}
            channelId={route.params?.params?.channelId}
            onProfileOpen={handleHeaderProfileOpen}
          />
        ),
      }}
    >
      <Stack.Screen
        name={Routes.Conversation}
        options={{
          title: t('screen.conversation.title'),
        }}
      >
        {(props) => (
          <ConversationScreen
            {...props}
            onMessageAttachmentsPresent={handleConversationMessageAttachmentsPresent}
            onRequestCoins={handleConversationRequestCoins}
            onSendCoins={handleConversationSendCoins}
            onShouldClose={handleConversationClose}
            onSystemMessageAction={handleConversationSystemMessageAction}
            onURLPresent={handleConversationURLPresent}
          />
        )}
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

export default ConversationNavigator
