import React, { ElementRef, useCallback, useRef, useState } from 'react'
import { useMutation, useQuery } from '@apollo/client'
import { StackActions } from '@react-navigation/native'
import { StackHeaderProps } from '@react-navigation/stack'
import { useDebouncedCallback } from 'use-debounce/lib'

import compact from 'lodash/compact'
import isEmpty from 'lodash/isEmpty'

import { cameraIcon, photoLibraryIcon, trashIcon } from 'assets/images'

import updateChannelMutation from 'graphql/mutations/chat/updateChannel.graphql'
import chatChannelQuery from 'graphql/queries/chat/channel.graphql'

import { Routes } from 'constants/navigation'

import { UploadPhotoType } from 'services/api/handlers/uploader'
import { useApp } from 'services/app'
import t, { useScopedI18n } from 'services/i18n'
import { SafeAreaView } from 'services/safeArea'
import Shared from 'services/shared'
import { showError, showSuccess } from 'services/toast'

import Utils from 'utils'

import { ImagePickerCoordinator } from 'coordinators'

import { CommunicationPanel, PhotoPicker, UserImage } from 'components/blocks'
import { ActionSheet, Column, Row, Text } from 'components/ui'

import {
  ActionButton,
  BlankContainer,
  ChevronIcon,
  EditIcon,
  GradientLayer,
  ImageContainer,
  PanelContainer,
  StatusBar,
  TopContainer,
} from './styles'

type Props = StackHeaderProps & {
  scene: {
    route?: {
      params?: {
        channelId?: string
      }
    }
  }
}

enum UrlType {
  AvatarUrl = 'avatarUrl',
  BackgroundUrl = 'backgroundUrl',
}

type Photo = {
  file: App.File | null
  fileUri: App.File['uri'] | null
}

function UserGroupProfileHeader({ scene, previous, navigation }: Props) {
  const [photo, setPhoto] = useState<Photo>({ file: null, fileUri: null })
  const [backgroundPhoto, setBackgroundPhoto] = useState<Photo>({ file: null, fileUri: null })

  const actionSheetRef = useRef<ElementRef<typeof ActionSheet>>(null)

  const { viewer } = useApp()
  const channelId = scene?.route?.params?.channelId

  const s = useScopedI18n('header.userGroupProfile')

  const { data: cData } = useQuery(chatChannelQuery, {
    variables: { id: channelId },
    fetchPolicy: 'cache-and-network',
    skip: !channelId,
  })

  const isViewerAdmin = Utils.Chat.isUserAdmin(cData?.channel, viewer)
  const availableBackground = backgroundPhoto.fileUri || cData?.channel?.background?.url

  const [updateChannel] = useMutation(updateChannelMutation, {
    // onCompleted: (data) => {
    //   openConversation(data.updateChannel.id)
    // },
  })

  const debouncedGoBack = useDebouncedCallback(() => {
    if (navigation.isFocused() && navigation.canGoBack()) {
      navigation.dispatch({ ...StackActions.pop(), source: scene.route.key })
    }
  }, 50)

  const handleUploadPress = useCallback(() => {
    actionSheetRef.current?.show()
  }, [])

  const renderBackButton = () => {
    if (previous) {
      return (
        <Row width="100%" justifyBetween>
          <ActionButton mr={4} onPress={debouncedGoBack.callback}>
            <ChevronIcon />
          </ActionButton>
          {isViewerAdmin && (
            <ActionButton mr={4} onPress={handleUploadPress}>
              <EditIcon />
            </ActionButton>
          )}
        </Row>
      )
    }

    return null
  }

  const openConversation = useCallback(
    (id: string) => {
      navigation.navigate(Routes.ConversationNavigator, {
        screen: Routes.Conversation,
        params: { channelId: id },
      })
    },
    [navigation],
  )

  const handleUpdate = useCallback(
    async ({ file, urlType }: { file: Photo['file'] | null; urlType?: UrlType }) => {
      const variables: {
        channelId: string | undefined
        avatarUrl?: string | null
        backgroundUrl?: string | null
      } = { channelId }

      if (file && channelId) {
        try {
          if (urlType === UrlType.AvatarUrl) {
            const response = await Shared.getApi().uploader.uploadPhoto({
              image: file,
              type: UploadPhotoType.ProfilePhoto,
            })

            if (response.ok) {
              variables[urlType] = response.url
            } else {
              showError({
                title: t('common.toastMessage.error.title'),
                message: response.message,
              })
            }
          } else if (urlType === UrlType.BackgroundUrl) {
            const response = await Shared.getApi().uploader.uploadPhoto({
              image: file,
              entityId: channelId,
              type: UploadPhotoType.ChannelBackground,
            })

            if (response.ok) {
              variables[urlType] = response.url
            } else {
              showError({
                title: t('common.toastMessage.error.title'),
                message: response.message,
              })
            }
          }
        } catch (error) {
          showError({
            title: t('common.toastMessage.error.title'),
            message: Utils.Error.formatMessage(error.message),
          })
        }
      } else if (urlType) {
        variables[urlType] = null
      }

      if (isEmpty(variables)) {
        return
      }

      try {
        await updateChannel({ variables })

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

  const handleChat = useCallback(async () => {
    if (channelId) {
      openConversation(channelId)
    }
  }, [channelId, openConversation])

  const handlePhotoChange = useCallback(
    async (file: Photo['file'], fileUri?: Photo['fileUri']) => {
      setPhoto({ file, fileUri: fileUri || null })
      await handleUpdate({ file, urlType: UrlType.AvatarUrl })
    },
    [handleUpdate],
  )

  const handleBackgroundChange = useCallback(
    async (file: Photo['file'], fileUri?: Photo['fileUri']) => {
      setBackgroundPhoto({ file, fileUri: fileUri || null })
      await handleUpdate({ file, urlType: UrlType.BackgroundUrl })
    },
    [handleUpdate],
  )

  const renderContent = () => {
    if (!cData?.channel || !viewer) return null

    const name = Utils.Chat.getConversationName(cData.channel, viewer)

    return (
      <Column stretch>
        <Column mt={6} alignCenter stretch>
          {isViewerAdmin ? (
            <PhotoPicker
              photo={cData?.channel?.avatar?.medium?.url}
              previewPhoto={photo.fileUri}
              size={50}
              onChange={handlePhotoChange}
            />
          ) : (
            <UserImage
              image={cData?.channel?.avatar?.medium?.url}
              label={name}
              labelColorString={channelId}
              size={50}
            />
          )}

          <Row mt={4} px={6} alignCenter>
            <Text color="textContrast" fontSize={2} numberOfLines={1} bold>
              {name}
            </Text>
          </Row>
        </Column>

        <TopContainer ml={5}>{renderBackButton()}</TopContainer>

        <PanelContainer px={6}>
          <CommunicationPanel onChat={handleChat} />
        </PanelContainer>
      </Column>
    )
  }

  const renderActions = () => (
    <ActionSheet
      options={compact([
        {
          label: t('block.photoPicker.action.upload'),
          iconGlyph: photoLibraryIcon,
          iconProps: { size: 14 },
          onPress: () => {
            ImagePickerCoordinator.start({
              source: ImagePickerCoordinator.Source.ImageLibrary,
              onFinish: async ({ didCancel, assets }) => {
                if (!didCancel) {
                  await handleBackgroundChange(
                    Utils.Files.pickerResponseToFile(assets[0]),
                    assets[0].uri,
                  )
                }
              },
            })
          },
        },
        {
          label: t('block.photoPicker.action.take'),
          iconGlyph: cameraIcon,
          iconProps: { width: 19, height: 16 },
          onPress: () => {
            // TODO: test camera on real device
            ImagePickerCoordinator.start({
              source: ImagePickerCoordinator.Source.Camera,
              onFinish: async ({ didCancel, assets }) => {
                if (!didCancel) {
                  await handleBackgroundChange(
                    Utils.Files.pickerResponseToFile(assets[0]),
                    assets[0].uri,
                  )
                }
              },
            })
          },
        },
        availableBackground && {
          label: t('block.photoPicker.action.delete'),
          style: 'destructive',
          iconGlyph: trashIcon,
          iconProps: { width: 17, height: 18 },
          onPress: async () => {
            await handleBackgroundChange(null, null)
          },
        },
      ])}
      ref={actionSheetRef}
      title={
        availableBackground
          ? t('block.photoPicker.phrase.changePhoto')
          : t('block.photoPicker.phrase.uploadPhoto')
      }
    />
  )

  return (
    <>
      {!availableBackground ? (
        <BlankContainer>
          <StatusBar />

          <SafeAreaView top>
            <Column height={180}>{renderContent()}</Column>
          </SafeAreaView>

          {renderActions()}
        </BlankContainer>
      ) : (
        <ImageContainer source={{ uri: availableBackground }}>
          <StatusBar />

          <GradientLayer />

          <SafeAreaView top>
            <Column height={180}>{renderContent()}</Column>
          </SafeAreaView>

          {renderActions()}
        </ImageContainer>
      )}
    </>
  )
}

export default UserGroupProfileHeader
