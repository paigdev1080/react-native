import React, { useMemo } from 'react'
import { useQuery } from '@apollo/client'
import { StackActions } from '@react-navigation/native'
import { StackHeaderProps } from '@react-navigation/stack'
import { useDebouncedCallback } from 'use-debounce/lib'

import { editIcon } from 'assets/images'

import chatChannelQuery from 'graphql/queries/chat/channel.graphql'

import { Routes } from 'constants/navigation'

import { useApp } from 'services/app'
import { SafeAreaView } from 'services/safeArea'

import Utils from 'utils'

import { UserImage } from 'components/blocks'
import { Column, HeaderButton, Icon, Row, StatusBar, Text } from 'components/ui'

import { BackButton, ButtonContainer, ChevronIcon, Container, Details } from './styles'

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

function ChannelInfoHeader({ channelId: channelIdProp, scene, previous, navigation }: Props) {
  const { viewer } = useApp()

  const channelId = channelIdProp ?? scene.route?.params?.channelId

  const { data } = useQuery(chatChannelQuery, {
    variables: { channelId },
    skip: !channelId,
  })

  const { name, online, participants, visibilityDescription, isCreator } = useMemo(() => {
    if (!data || !viewer) return {}

    const participantsInner = Utils.Chat.getOtherParticipants(data.channel, viewer)
    return {
      participants: participantsInner,
      name: Utils.Chat.getConversationName(data.channel, viewer),
      online: Utils.Chat.getParticipantsOnline(participants),
      // TODO: temp! localize!
      visibilityDescription:
        data?.channel?.visibility === 'public' ? 'Public channel' : 'Private channel',
      isCreator: viewer.id === data.channel.creatorId,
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

  const handleEditChannelInfo = () => {
    navigation.navigate(Routes.EditChannelInfo, { channelId })
  }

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
        <Column height={42} pt={2} px={5} justifyCenter>
          <Row height={40} alignCenter>
            <BackButton
              disabled={!previous}
              left={0}
              position="absolute"
              top={4}
              onPress={debouncedGoBack.callback}
            >
              {!!previous && <ChevronIcon mr={4} />}
            </BackButton>
            {isCreator && (
              <ButtonContainer position="absolute" right={0}>
                <HeaderButton onPress={handleEditChannelInfo}>
                  <Icon glyph={editIcon} size={18} tintColor="header.actionIcon.tintColor" />
                </HeaderButton>
              </ButtonContainer>
            )}
          </Row>
        </Column>
        <Row mb={6} px={5} alignCenter>
          <UserImage
            image={avatar.image}
            label={name}
            labelColorString={avatar.labelColorString}
            size={50}
          />
          <Details ml={4} online={online}>
            <Text color="textContrast" fontSize={3} lineHeight={22} numberOfLines={1} semiBold>
              {name}
            </Text>
            <Text color="textContrast">{visibilityDescription}</Text>
          </Details>
        </Row>
      </SafeAreaView>
    </Container>
  )
}

export default ChannelInfoHeader
