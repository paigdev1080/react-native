import React, { useMemo } from 'react'
import { useQuery } from '@apollo/client'
import { StackActions } from '@react-navigation/native'
import { StackHeaderProps } from '@react-navigation/stack'
import { useDebouncedCallback } from 'use-debounce'

import head from 'lodash/head'

import ArrowLeftIcon from 'assets/images/arrowLeft.svg'
import ThreeDotsIcon from 'assets/images/threeDots.svg'

import channelQuery from 'graphql/queries/chat/channel.graphql'
import participantsQuery from 'graphql/queries/chat/participants.graphql'

import { ChatChannelKind } from 'constants/values'

import { useApp } from 'services/app'
import { useScopedI18n } from 'services/i18n'
import { SafeAreaView } from 'services/safeArea'

import Utils from 'utils'

import { UserImage } from 'components/blocks'
import { Column, HeaderButton, Row, StatusBar } from 'components/new/ui'
import { Text } from 'components/ui'

import { BackButton } from './styles'

type ChannelData = {
  channel: Api.ChatChannel
}

type ParticipantsData = {
  participants: Api.Cursored<Api.ChatParticipant>
}

type Props = StackHeaderProps & {
  channelId?: string
  scene: {
    route?: {
      params?: {
        channelId?: string
      }
    }
  }
  // TODO: payload should contain just channel and userId
  onProfileOpen?: (payload: {
    isGroup: boolean
    isBroadcast?: boolean
    userId?: string
    channelId: string
  }) => void
}

function ConversationHeader({
  channelId: channelIdProp,
  scene,
  previous,
  navigation,
  onProfileOpen,
}: Props) {
  const { viewer } = useApp()
  const s = useScopedI18n('header.conversation')
  const channelId = channelIdProp ?? scene.route.params?.channelId

  const { data: channelData } = useQuery<ChannelData>(channelQuery, {
    variables: { channelId },
    skip: !channelId,
  })
  const { data: participantsData } = useQuery<ParticipantsData>(participantsQuery, {
    variables: { channelId, limit: 3 },
    skip: !channelId,
  })
  const channel = channelData?.channel
  const participants = participantsData?.participants?.rows

  const { isGroup, isBroadcast, participantsCount, user, name } = useMemo(() => {
    if (!channel || !viewer?.id) {
      return { name: '', isGroup: false, isChannel: false, user: null }
    }

    const otherParticipants = Utils.Chat.getOtherParticipantsV2(viewer.id, participants)

    return {
      isGroup: channel?.kind === ChatChannelKind.Group,
      isBroadcast: channel?.kind === ChatChannelKind.Broadcast,
      participantsCount: channel?.participantsCount,
      name: Utils.Chat.getConversationNameV2(channel, viewer.id, otherParticipants),
      user: head(otherParticipants)?.user,
    }
  }, [channel, participants, viewer?.id])

  const avatar = useMemo(
    () => ({
      image:
        isGroup || isBroadcast ? channel?.avatar?.medium?.url : user?.profile?.avatar?.medium?.url,
      labelColorString: isGroup || isBroadcast ? channelId : user?.id,
    }),
    [channelId, channel, user, isGroup, isBroadcast],
  )

  const goBack = useDebouncedCallback(() => {
    if (navigation.isFocused() && navigation.canGoBack()) {
      navigation.dispatch({ ...StackActions.pop(), source: scene.route.key })
    }
  }, 50)

  const handleProfileOpen = () => {
    if (channelId) onProfileOpen?.({ isGroup, isBroadcast, channelId, userId: user?.id })
  }

  const description = useMemo(() => {
    if (isGroup) {
      return (
        <Text color="textSecondary" fontSize={0} lineHeight={0} medium>
          {s('phrase.members', { count: participantsCount })}
        </Text>
      )
    }

    if (isBroadcast) {
      return (
        <Text color="textSecondary" fontSize={0} lineHeight={0} medium>
          {s('phrase.subscribers', { count: participantsCount })}
        </Text>
      )
    }

    /* TODO: temporary disabled */
    // if (online) {
    //   return (
    //     <Text color="textSecondary" fontSize={0} medium>
    //       {s('phrase.online')}
    //     </Text>
    //   )
    // }

    return null
  }, [isGroup, isBroadcast, participantsCount, s])

  return (
    <Column bg="primary">
      <StatusBar />
      <SafeAreaView top />

      <Row height="56px" px={5} alignCenter>
        <BackButton disabled={!previous} onPress={goBack}>
          {!!previous && (
            <Column mr={3} size={24} alignCenter justifyCenter>
              <ArrowLeftIcon fill="text" />
            </Column>
          )}

          <UserImage
            image={avatar.image}
            label={name}
            labelColorString={avatar.labelColorString}
            size={34}
          />
        </BackButton>

        <Column height="32px" mx={3} justifyAround stretch>
          <Text fontSize={2} lineHeight={2} numberOfLines={1} semiBold>
            {name}
          </Text>

          {description}
        </Column>

        <Row>
          <HeaderButton size={24} onPress={handleProfileOpen}>
            <ThreeDotsIcon fill="text" />
          </HeaderButton>
        </Row>
      </Row>
    </Column>
  )
}

export default ConversationHeader
