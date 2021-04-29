import React from 'react'
import { useQuery } from '@apollo/client'
import { StackActions } from '@react-navigation/native'
import { StackHeaderProps } from '@react-navigation/stack'
import { useDebouncedCallback } from 'use-debounce/lib'

import chatChannelQuery from 'graphql/queries/chat/channel.graphql'

import { useApp } from 'services/app'
import { SafeAreaView } from 'services/safeArea'

import Utils from 'utils'

import { UserImage } from 'components/blocks'
import { Column, Row, StatusBar, Text } from 'components/ui'

import { ActionButton, ChevronIcon, Container, Details } from './styles'

type Props = StackHeaderProps & {
  scene: {
    route?: {
      params?: {
        channelId?: string
      }
    }
  }
}

function ConversationHeader({ scene, previous, navigation }: Props) {
  const { viewer } = useApp()
  const channelId = scene.route?.params?.channelId

  const { data } = useQuery(chatChannelQuery, {
    variables: { id: channelId },
    skip: !channelId,
  })

  const debouncedGoBack = useDebouncedCallback(() => {
    if (navigation.isFocused() && navigation.canGoBack()) {
      navigation.dispatch({ ...StackActions.pop(), source: scene.route.key })
    }
  }, 50)

  if (!data || !viewer) {
    return (
      <Container>
        <StatusBar barStyle="light-content" />

        <SafeAreaView top>
          <Column height="56px" pt={2} px={5} />
        </SafeAreaView>
      </Container>
    )
  }

  const participants = Utils.Chat.getOtherParticipants(data.channel, viewer)
  const name = Utils.Chat.getParticipantsName(participants)
  const online = Utils.Chat.getParticipantsOnline(participants)

  const renderBackButton = () => {
    if (previous) {
      return (
        <ActionButton mr={4} onPress={debouncedGoBack.callback}>
          <ChevronIcon />
        </ActionButton>
      )
    }

    return null
  }

  const renderAvatar = () => <UserImage label={name} labelColorString={name} size={35} />

  const renderDetails = () => (
    <Details ml={4} online={online}>
      <Text color="textContrast" fontSize={3} lineHeight={22} numberOfLines={1} semiBold>
        {name}
      </Text>

      {online && (
        <Text color="textContrast" fontSize={0} numberOfLines={1} medium>
          online
        </Text>
      )}
    </Details>
  )

  return (
    <Container>
      <StatusBar barStyle="light-content" />

      <SafeAreaView top>
        <Column height="56px" pt={2} px={5} justifyCenter>
          <Row height="40px" alignCenter>
            {renderBackButton()}
            {renderAvatar()}
            {renderDetails()}
          </Row>
        </Column>
      </SafeAreaView>
    </Container>
  )
}

export default ConversationHeader
