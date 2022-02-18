import React, { useCallback, useMemo } from 'react'
import { useQuery } from '@apollo/client'
import { StackActions } from '@react-navigation/native'
import { StackHeaderProps } from '@react-navigation/stack'
import { useDebouncedCallback } from 'use-debounce/lib'

import { moreVerticalIcon } from 'assets/images'

import chatChannelQuery from 'graphql/queries/chat/channel.graphql'

import { ChatChannelKind } from 'constants/values'

import { useApp } from 'services/app'
import { SafeAreaView } from 'services/safeArea'

import Utils from 'utils'

import { UserImage } from 'components/blocks'
import { Column, HeaderButton, Icon, Row, StatusBar, Text } from 'components/ui'

import { BackButton, ChevronIcon, Container, Details } from './styles'

type Props = StackHeaderProps & {
  channelId?: string
  scene: {
    route?: {
      params?: {
        channelId?: string
      }
    }
  }
  onChannelInfo?: (channelId: string) => void
}

function ChannelHeader({
  channelId: channelIdProp,
  scene,
  previous,
  navigation,
  onChannelInfo,
}: Props) {
  const { viewer } = useApp()

  const channelId = channelIdProp ?? scene.route?.params?.channelId

  const { data } = useQuery(chatChannelQuery, {
    variables: { channelId },
    skip: !channelId,
  })

  const isParticipant = data?.channel?.isParticipant ?? false

  const { isGroup, name, online, participants } = useMemo(() => {
    if (!data || !viewer) return {}

    const participantsInner = Utils.Chat.getOtherParticipants(data?.channel, viewer)
    return {
      isGroup: data?.channel?.kind === ChatChannelKind.Group,
      participants: participantsInner,
      name: Utils.Chat.getConversationName(data?.channel, viewer),
      online: Utils.Chat.getParticipantsOnline(participants),
    }
  }, [data, viewer])

  const debouncedGoBack = useDebouncedCallback(() => {
    if (navigation.isFocused() && navigation.canGoBack()) {
      navigation.dispatch({ ...StackActions.pop(), source: scene.route.key })
    }
  }, 50)

  const avatar = useMemo(
    () => ({
      image: data?.channel?.avatar?.medium?.url,
      labelColorString: channelId,
    }),
    [channelId, data],
  )

  const handleChannelInfo = useCallback(() => {
    if (!channelId) return
    onChannelInfo?.(channelId)
  }, [channelId, onChannelInfo])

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

  return (
    <Container>
      <StatusBar barStyle="light-content" />
      <SafeAreaView top>
        <Column height={56} pt={2} px={5} justifyCenter>
          <Row height={40} alignCenter>
            <BackButton disabled={!previous} onPress={debouncedGoBack.callback}>
              {!!previous && <ChevronIcon mr={4} />}
              <UserImage
                image={avatar.image}
                label={name}
                labelColorString={avatar.labelColorString}
                size={34}
              />
            </BackButton>
            <Details ml={4} online={online}>
              <Text color="textContrast" fontSize={4} lineHeight={22} numberOfLines={1} semiBold>
                {name}
              </Text>
              <Text color="textContrast" fontSize={0}>
                {participants.length} subscribers
              </Text>
              {!isGroup && online && (
                <Text color="textContrast" fontSize={0} numberOfLines={1} medium>
                  online
                </Text>
              )}
            </Details>

            {isParticipant && (
              <HeaderButton onPress={handleChannelInfo}>
                <Icon glyph={moreVerticalIcon} size={24} tintColor="header.actionIcon.tintColor" />
              </HeaderButton>
            )}
          </Row>
        </Column>
      </SafeAreaView>
    </Container>
  )
}

export default ChannelHeader
