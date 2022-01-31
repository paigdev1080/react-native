import React, { useCallback, useMemo } from 'react'
import { TouchableOpacity } from 'react-native'
import { useQuery } from '@apollo/client'
import { StackActions } from '@react-navigation/native'
import { StackHeaderProps } from '@react-navigation/stack'
import { useDebouncedCallback } from 'use-debounce/lib'

import head from 'lodash/head'

import { editIcon, moreVertIcon } from 'assets/images'

import chatChannelQuery from 'graphql/queries/chat/channel.graphql'

import { Routes } from 'constants/navigation'
import { ChatChannelKind } from 'constants/values'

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
  onChannelInfo: (event) => void
}

function ChannelInfoHeader({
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

  const { isGroup, name, online, user, participants } = useMemo(() => {
    if (!data || !viewer) return {}

    const participantsInner = Utils.Chat.getOtherParticipants(data?.channel, viewer)
    return {
      isGroup: data?.channel?.kind === ChatChannelKind.Group,
      participants: participantsInner,
      name: Utils.Chat.getConversationName(data?.channel, viewer),
      online: Utils.Chat.getParticipantsOnline(participants),
      user: head(participantsInner)?.user,
    }
  }, [data, viewer])

  const debouncedGoBack = useDebouncedCallback(() => {
    if (navigation.isFocused() && navigation.canGoBack()) {
      navigation.dispatch({ ...StackActions.pop(), source: scene.route.key })
    }
  }, 50)

  const avatar = useMemo(
    () => ({
      image: isGroup ? data?.channel?.avatar?.medium?.url : user?.profile?.avatar?.medium?.url,
      labelColorString: isGroup ? channelId : user?.id,
    }),
    [channelId, data, isGroup, user],
  )

  const handleEditChannelInfo = () => {
    navigation.navigate(Routes.EditChannelInfo, { channelId })
  }

  // TODO: refactor this. remove navigation, use callbacks instead
  const handleProfile = useCallback(() => {
    if (isGroup) {
      navigation.navigate(Routes.UserGroupProfile, { channelId })
    } else {
      navigation.navigate(Routes.UserProfile, { channelId, userId: user?.id })
    }
  }, [channelId, isGroup, navigation, user])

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
        <Column backgroundColor="red" height={56} pt={2} px={5} justifyCenter>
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
            <ButtonContainer position="absolute" right={4}>
              <HeaderButton onPress={handleEditChannelInfo}>
                <Icon glyph={editIcon} size={20} tintColor="header.actionIcon.tintColor" />
              </HeaderButton>
              <HeaderButton onPress={handleProfile}>
                <Icon glyph={moreVertIcon} size={20} tintColor="header.actionIcon.tintColor" />
              </HeaderButton>
            </ButtonContainer>
          </Row>
        </Column>
        <Column height={56} mb={6}>
          <Row px={5}>
            <UserImage
              image={avatar.image}
              label={name}
              labelColorString={avatar.labelColorString}
              size={35}
            />
            <Details ml={4} online={online}>
              <TouchableOpacity onPress={() => onChannelInfo(channelId)}>
                <Text color="textContrast" fontSize={3} lineHeight={22} numberOfLines={1} semiBold>
                  {name}
                </Text>
                <Text color="textContrast">Public channel</Text>
              </TouchableOpacity>
              {!isGroup && online && (
                <Text color="textContrast" fontSize={0} numberOfLines={1} medium>
                  online
                </Text>
              )}
            </Details>
          </Row>
        </Column>
      </SafeAreaView>
    </Container>
  )
}

export default ChannelInfoHeader
