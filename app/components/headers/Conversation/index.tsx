import React from 'react'
import { useQuery } from '@apollo/client'
import { StackActions } from '@react-navigation/native'
import { StackHeaderProps } from '@react-navigation/stack'
import { useDebouncedCallback } from 'use-debounce/lib'

import head from 'lodash/head'

import { infoIcon } from 'assets/images'

import chatChannelQuery from 'graphql/queries/chat/channel.graphql'

import { Routes } from 'constants/navigation'
import { ChatChannelKind } from 'constants/values'

import { useApp } from 'services/app'
import { SafeAreaView } from 'services/safeArea'

import Utils from 'utils'

import { UserImage } from 'components/blocks'
import { Column, HeaderButton, Icon, Row, StatusBar, Text } from 'components/ui'

import { ActionButton, ChevronIcon, Container, Details } from './styles'

type Props = StackHeaderProps & {
  channelId?: string
  scene: {
    route?: {
      params?: {
        channelId?: string
      }
    }
  }
}

function ConversationHeader({ channelId: channelIdProp, scene, previous, navigation }: Props) {
  const { viewer } = useApp()

  const channelId = channelIdProp ?? scene.route?.params?.channelId

  const { data } = useQuery(chatChannelQuery, {
    variables: { id: channelId },
    skip: !channelId,
  })

  const isGroup = data?.channel?.kind === ChatChannelKind.Group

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
          <Column height={56} pt={2} px={5} />
        </SafeAreaView>
      </Container>
    )
  }

  const participants = Utils.Chat.getOtherParticipants(data.channel, viewer)
  const name = Utils.Chat.getConversationName(data.channel, viewer)
  const online = Utils.Chat.getParticipantsOnline(participants)
  const user = head(participants)?.user

  const handleProfile = () => {
    if (isGroup) {
      navigation.navigate(Routes.UserGroupProfile, { channelId })
    } else {
      navigation.navigate(Routes.UserProfile, { channelId, userId: user?.id })
    }
  }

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

  const renderAvatar = () => {
    if (isGroup) {
      return (
        <UserImage
          image={data?.channel?.avatar?.medium?.url}
          label={name}
          labelColorString={channelId}
          size={35}
        />
      )
    }

    return (
      <UserImage
        image={user?.profile?.avatar?.medium?.url}
        label={name}
        labelColorString={user?.id}
        size={35}
      />
    )
  }

  const renderDetails = () => (
    <Details ml={4} online={online}>
      <Text color="textContrast" fontSize={3} lineHeight={22} numberOfLines={1} semiBold>
        {name}
      </Text>

      {!isGroup && online && (
        <Text color="textContrast" fontSize={0} numberOfLines={1} medium>
          online
        </Text>
      )}
    </Details>
  )

  const renderActions = () => (
    <Row>
      <HeaderButton onPress={handleProfile}>
        <Icon glyph={infoIcon} size={20} tintColor="header.actionIcon.tintColor" />
      </HeaderButton>
    </Row>
  )

  return (
    <Container>
      <StatusBar barStyle="light-content" />
      <SafeAreaView top>
        <Column height={56} pt={2} px={5} justifyCenter>
          <Row height={40} alignCenter>
            {/* FUCKING HELL ?!??!?! */}
            {renderBackButton()}
            {renderAvatar()}
            {renderDetails()}
            {renderActions()}
            {/*  */}
          </Row>
        </Column>
      </SafeAreaView>
    </Container>
  )
}

export default ConversationHeader
