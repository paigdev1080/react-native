import React, { useCallback } from 'react'
import { useMutation, useQuery } from '@apollo/client'
import { StackScreenProps } from '@react-navigation/stack'
import KeyboardSpacer from 'react-native-keyboard-spacer'

import createMessageMutation from 'graphql/mutations/chat/createMessage.graphql'
import moreMessagesQuery from 'graphql/queries/chat/moreMessages.graphql'

import t from 'services/i18n'
import { invokeForPlatform } from 'services/picking'
import { SafeAreaView, useSafeAreaInsets } from 'services/safeArea'
import { showError } from 'services/toast'

import Utils from 'utils'

import { MessageInput, MessageList } from 'components/blocks'
import { Column, Row } from 'components/ui'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  // onConversationOpen: (channel: Api.ChatChannel) => void
  // onSearchUser: () => void
}

function ConversationScreen({ route }: Props) {
  const { bottom } = useSafeAreaInsets()
  const channelId = route.params?.channelId

  const { data, networkStatus, refetch, fetchMore } = useQuery(moreMessagesQuery, {
    variables: { channelId, first: 10 },
    notifyOnNetworkStatusChange: true,
    fetchPolicy: 'cache-and-network',
  })

  const [createMessage] = useMutation(createMessageMutation, {
    onCompleted: (response) => {
      console.log({ response })
      // onConversationOpen(data.createChannel)
    },
  })

  const renderSpacer = () =>
    invokeForPlatform({
      ios: () => <KeyboardSpacer topSpacing={-bottom} />,
    })

  const handleSendMessage = useCallback(
    async (content) => {
      try {
        await createMessage({ variables: { channelId, content } })
      } catch (error) {
        showError({
          title: t('common.toastMessage.error.title'),
          message: Utils.Error.formatMessage(error.message),
        })
      }
    },
    [channelId, createMessage],
  )

  return (
    <Column justifyEnd stretch>
      <MessageList messages={data?.moreMessages?.messages || []} />

      <Column backgroundColor="backgroundAccent">
        <Row pb={5} pt={4} px={6}>
          <SafeAreaView bottom>
            <MessageInput onSendMessage={handleSendMessage} />
          </SafeAreaView>
        </Row>

        {renderSpacer()}
      </Column>
    </Column>
  )
}

export default ConversationScreen
