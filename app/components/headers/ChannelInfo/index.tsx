import React, { useCallback, useMemo, useState } from 'react'
import { Alert } from 'react-native'
import { useMutation, useQuery } from '@apollo/client'
import { StackActions } from '@react-navigation/native'
import { StackHeaderProps } from '@react-navigation/stack'
import { useDebouncedCallback } from 'use-debounce/lib'

import { editIcon } from 'assets/images'
import ThreeDotsIcon from 'assets/images/threeDots.svg'

import deleteChannelMutation from 'graphql/mutations/chat/deleteChannel.graphql'
import leaveChannelMutation from 'graphql/mutations/chat/leaveChannel.graphql'
import chatChannelQuery from 'graphql/queries/chat/channel.graphql'
import ChatChannelUpdater from 'graphql/updaters/chatChannel'

import { Routes } from 'constants/navigation'

import { useApp } from 'services/app'
import t, { useScopedI18n } from 'services/i18n'
import { SafeAreaView } from 'services/safeArea'
import { showError } from 'services/toast'

import Utils from 'utils'

import { UserImage } from 'components/blocks'
import { ActionSheet } from 'components/new/ui'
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

enum ActionSheetOptionId {
  DeleteChannel = 'DeleteChannel',
  LeaveChannel = 'LeaveChannel',
}
interface Option {
  id: ActionSheetOptionId
  title: string
}

function ChannelInfoHeader({ channelId: channelIdProp, scene, previous, navigation }: Props) {
  const [actionSheetVisible, setActionSheetVisible] = useState(false)
  const { viewer } = useApp()
  const s = useScopedI18n('header.channelInfo')

  const channelId = channelIdProp ?? scene.route?.params?.channelId

  const { data } = useQuery(chatChannelQuery, {
    variables: { channelId },
    skip: !channelId,
  })

  const [deleteChannel] = useMutation(deleteChannelMutation)
  const [leaveChannel] = useMutation(leaveChannelMutation)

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

  const handleChannelDelete = useCallback(async () => {
    if (!channelId) return

    // TODO: I18n
    try {
      Alert.alert('Delete channel?', 'This action is irreversible', [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            const response = await deleteChannel({
              variables: { id: channelId },
              update: ChatChannelUpdater.evict(channelId),
            })

            if (response.data.deleteChannel.ok) {
              navigation.navigate(Routes.ChatNavigator, {
                screen: Routes.Chat,
              })
            }
          },
        },
      ])
    } catch (error) {
      showError({
        title: t('common.toastMessage.error.title'),
        message: Utils.Error.formatMessage(error.message),
      })
    }
  }, [channelId, deleteChannel, navigation])

  const handleChannelLeave = useCallback(async () => {
    if (!channelId) return

    // TODO: I18n
    try {
      Alert.alert('Leave channel?', 'This action is irreversible', [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Leave',
          style: 'destructive',
          onPress: async () => {
            const response = await leaveChannel({
              variables: { id: channelId },
              update: ChatChannelUpdater.evict(channelId),
            })

            if (response.data.leaveChannel.ok) {
              navigation.navigate(Routes.ChatNavigator, {
                screen: Routes.Chat,
              })
            }
          },
        },
      ])
    } catch (error) {
      showError({
        title: t('common.toastMessage.error.title'),
        message: Utils.Error.formatMessage(error.message),
      })
    }
  }, [channelId, leaveChannel, navigation])

  const actionSheetOptions = useMemo(() => {
    const result: Option[] = []

    if (isCreator) {
      result.push({
        id: ActionSheetOptionId.DeleteChannel,
        title: s('action.deleteChannel'),
      })
    } else {
      result.push({
        id: ActionSheetOptionId.LeaveChannel,
        title: s('action.leaveChannel'),
      })
    }

    return result
  }, [isCreator, s])

  const handleSheetClose = (optionId?: string | number) => {
    setActionSheetVisible(false)

    switch (optionId) {
      case ActionSheetOptionId.DeleteChannel:
        handleChannelDelete()
        break
      case ActionSheetOptionId.LeaveChannel:
        handleChannelLeave()
        break
      default:
        break
    }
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

            <Row position="absolute" right={0}>
              {isCreator && (
                <ButtonContainer>
                  <HeaderButton onPress={handleEditChannelInfo}>
                    <Icon glyph={editIcon} size={18} tintColor="header.actionIcon.tintColor" />
                  </HeaderButton>
                </ButtonContainer>
              )}

              <ButtonContainer>
                <HeaderButton onPress={() => setActionSheetVisible(true)}>
                  <ThreeDotsIcon fill="header.actionIcon.tintColor" />
                </HeaderButton>
              </ButtonContainer>
            </Row>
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
            <Text color="textContrast" fontSize={4} lineHeight={22} numberOfLines={1} semiBold>
              {name}
            </Text>
            <Text color="textContrast">{visibilityDescription}</Text>
          </Details>
        </Row>
      </SafeAreaView>

      <ActionSheet
        options={actionSheetOptions}
        title="Channel"
        visible={actionSheetVisible}
        onClose={handleSheetClose}
      />
    </Container>
  )
}

export default ChannelInfoHeader
