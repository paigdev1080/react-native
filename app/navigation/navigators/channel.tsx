import React, { useCallback, useState } from 'react'
import { useMutation, useQuery } from '@apollo/client'
import { useNavigation } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'

import updateChannelMutation from 'graphql/mutations/chat/updateChannel.graphql'
import chatChannelQuery from 'graphql/queries/chat/channel.graphql'

import { Routes } from 'constants/navigation'

import t, { useScopedI18n } from 'services/i18n'
import { SafeAreaView } from 'services/safeArea'
import { showError, showSuccess } from 'services/toast'

import Utils from 'utils'

import { MessageAttachmentsScreen, WebScreen } from 'screens'
import ChannelScreen from 'screens/Channel'
import ChannelInfoScreen from 'screens/ChannelInfo'
import EditChannelInfoScreen from 'screens/EditChannelInfo'

import { MessageAttachmentsHeader, RichTextHeader } from 'components/headers'
import ChannelHeader from 'components/headers/Channel'
import ChannelInfoHeader from 'components/headers/ChannelInfo'
import EditChannelInfoHeader from 'components/headers/EditChannelInfo'

const Stack = createStackNavigator()

function ChannelNavigator({ route }) {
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

  const handleChannelInfo = useCallback(
    (channelId: string) => {
      navigation.navigate(Routes.ChannelInfo, {
        channelId,
      })
    },
    [navigation],
  )

  const s = useScopedI18n('header.userGroupProfile')

  const channelId = route.params?.params?.channelId

  const { data: channelData } = useQuery(chatChannelQuery, {
    variables: { channelId },
    skip: !channelId,
  })
  const [channelName, setChannelName] = useState(channelData?.channel?.name) as any

  const [updateChannel] = useMutation(updateChannelMutation, {
    onCompleted: (data) => {
      navigation.navigate(Routes.ChannelInfo, {
        channelId,
      })
    },
  })

  const handleChangeName = useCallback(
    async (value: string) => {
      try {
        await updateChannel({
          variables: { channelId, name: channelName },
        })

        showSuccess({
          title: s('toastMessage.channelChanged.title'),
          message: s('toastMessage.channelChanged.message'),
        })
      } catch (error) {
        showError({
          title: t('common.toastMessage.error.title'),
          message: Utils.Error.formatMessage(error.message),
        })
      }
    },
    [channelId, s, updateChannel],
  )

  const handleDeleteChannel = useCallback(() => {
    navigation.navigate(Routes.ChatNavigator, {
      screen: Routes.Chat,
    })
  }, [navigation])

  return (
    <Stack.Navigator headerMode="screen" screenOptions={{}}>
      <Stack.Screen
        name={Routes.Channel}
        options={{
          title: t('screen.channel.title'),
          header: (props) => (
            <ChannelHeader
              onChannelInfo={handleChannelInfo}
              {...props}
              channelId={route.params?.params?.channelId}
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
            onSystemMessageAction={handleConversationSystemMessageAction}
            onURLPresent={handleConversationURLPresent}
          />
        )}
      </Stack.Screen>

      <Stack.Screen
        name={Routes.ChannelInfo}
        options={{
          header: (props) => (
            <ChannelInfoHeader
              channelId={route.params?.params?.channelId}
              onChannelInfo={() => {}}
              {...props}
            />
          ),
        }}
      >
        {(props) => <ChannelInfoScreen channelId={route.params?.params?.channelId} {...props} />}
      </Stack.Screen>

      <Stack.Screen
        name={Routes.EditChannelInfo}
        options={{
          header: (props) => (
            <EditChannelInfoHeader
              channelId={route.params?.params?.channelId}
              onSubmitForm={handleChangeName}
              {...props}
            />
          ),
        }}
      >
        {(props) => (
          <EditChannelInfoScreen
            channelId={route.params?.params?.channelId}
            channelName={channelName}
            onChangeChannelName={(value) => {
              setChannelName(value)
            }}
            onDeleteChannel={handleDeleteChannel}
            {...props}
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

      <Stack.Screen name={Routes.ConversationWeb}>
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
