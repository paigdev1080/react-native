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
  scene: {
    route?: {
      params?: {
        channelId?: string
      }
    }
  }
  onProfileOpen?: (payload: { isGroup: boolean; userId?: string; channelId: string }) => void
}

function ConversationHeader({ scene, previous, navigation, onProfileOpen }: Props) {
  const { viewer } = useApp()
  const s = useScopedI18n('header.conversation')
  const channelId = scene.route.params?.channelId

  const { data } = useQuery<ChannelData>(channelQuery, {
    variables: { channelId },
    skip: !channelId,
  })

  const { data: participantsData } = useQuery<ParticipantsData>(participantsQuery, {
    variables: { channelId, limit: 3 },
    skip: !channelId,
  })

  const { isGroup, name, user, participantsCount } = useMemo(() => {
    if (!data || !viewer) {
      return { isGroup: false, name: '', user: null, participantsCount: 0 }
    }

    const participants = participantsData?.participants?.rows

    return {
      isGroup: data?.channel?.kind === ChatChannelKind.Group,
      participantsCount: data?.channel?.participantsCount,
      name: Utils.Chat.getConversationNameV2(data.channel, viewer.id, participants),
      // online: Utils.Chat.getParticipantsOnline(participants),
      user: head(participants)?.user,
    }
  }, [data, participantsData, viewer])

  const avatar = useMemo(
    () => ({
      image: isGroup ? data?.channel?.avatar?.medium?.url : user?.profile?.avatar?.medium?.url,
      labelColorString: isGroup ? channelId : user?.id,
    }),
    [channelId, data, isGroup, user],
  )

  const goBack = useDebouncedCallback(() => {
    if (navigation.isFocused() && navigation.canGoBack()) {
      navigation.dispatch({ ...StackActions.pop(), source: scene.route.key })
    }
  }, 50)

  const handleProfileOpen = () => {
    if (channelId) onProfileOpen?.({ isGroup, channelId, userId: user?.id })
  }

  return (
    <Column bg="primary">
      <StatusBar />
      <SafeAreaView top />

      <Row height="56px" px={5} alignCenter>
        <BackButton disabled={!previous} onPress={goBack}>
          {!!previous && <ArrowLeftIcon fill="text" mr={4} />}

          <UserImage
            image={avatar.image}
            label={name}
            labelColorString={avatar.labelColorString}
            size={32}
          />
        </BackButton>

        <Column height="32px" mx={3} justifyAround stretch>
          <Text fontSize={2} numberOfLines={1} semiBold>
            {name}
          </Text>

          {isGroup && (
            <Text color="textSecondary" fontSize={0} medium>
              {s('phrase.members', { count: participantsCount })}
            </Text>
          )}

          {/* TODO: temporary disabled
          {!isGroup && online && (
            <Text color="textSecondary" fontSize={0} medium>
              {s('phrase.online')}
            </Text>
          )} */}
        </Column>

        <Row>
          <HeaderButton width="26px" onPress={handleProfileOpen}>
            <ThreeDotsIcon fill="text" />
          </HeaderButton>
        </Row>
      </Row>
    </Column>
  )
}

export default ConversationHeader
