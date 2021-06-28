import React, { ElementRef, useCallback, useRef, useState } from 'react'
import { useMutation } from '@apollo/client'
import { useNavigation } from '@react-navigation/native'
import { useDebouncedCallback } from 'use-debounce/lib'

import compact from 'lodash/compact'
import isEmpty from 'lodash/isEmpty'

import { cameraIcon, photoLibraryIcon, trashIcon } from 'assets/images'

import updateProfileMutation from 'graphql/mutations/updateProfile.graphql'

import { UploadPhotoType } from 'services/api/handlers/uploader'
import { useApp } from 'services/app'
import t, { useScopedI18n } from 'services/i18n'
import { SafeAreaView } from 'services/safeArea'
import Shared from 'services/shared'
import { showError, showSuccess } from 'services/toast'

import Utils from 'utils'

import { ImagePickerCoordinator } from 'coordinators'

import { PhotoPicker } from 'components/blocks'
import { ActionSheet, Column, Row, Text } from 'components/ui'

import {
  ActionButton,
  AvatarContainer,
  BlankContainer,
  ChevronIcon,
  EditIcon,
  GradientLayer,
  ImageContainer,
  StatusBar,
  TopContainer,
} from './styles'

type Props = {
  onFinishUpdatingProfile: () => void
  onStartUpdatingProfile: () => void
}

type Photo = {
  file: App.File | null
  fileUri: App.File['uri'] | null
}

enum UrlType {
  PhotoUrl = 'photoUrl',
  BackgroundUrl = 'backgroundUrl',
}

function EditProfileHeader({ onFinishUpdatingProfile, onStartUpdatingProfile }: Props) {
  const [profilePhoto, setProfilePhoto] = useState<Photo>({ file: null, fileUri: null })
  const [backgroundPhoto, setBackgroundPhoto] = useState<Photo>({ file: null, fileUri: null })

  const actionSheetRef = useRef<ElementRef<typeof ActionSheet>>(null)

  const s = useScopedI18n('screen.editProfile')

  const { viewer } = useApp()

  const navigation = useNavigation()

  const [updateProfile] = useMutation(updateProfileMutation)

  const availableBackground = backgroundPhoto.fileUri || viewer?.profile?.background?.url

  const handleUpdate = useCallback(
    async ({
      file,
      statusMessage,
      urlType,
    }: {
      file?: Photo['file'] | null
      statusMessage?: string
      urlType?: UrlType
    }) => {
      const variables: {
        photoUrl?: string | null
        backgroundUrl?: string | null
        statusMessage?: string
      } = {}

      if (file) {
        try {
          if (urlType === UrlType.PhotoUrl) {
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
              type: UploadPhotoType.ProfileBackground,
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

      if (statusMessage) {
        variables.statusMessage = statusMessage
      }

      if (isEmpty(variables)) {
        return
      }

      try {
        onStartUpdatingProfile()

        await updateProfile({
          variables,
        })

        showSuccess({
          title: s('toastMessage.profileChanged.title'),
          message: s('toastMessage.profileChanged.message'),
        })
      } catch (error) {
        showError({
          title: t('common.toastMessage.error.title'),
          message: Utils.Error.formatMessage(error.message),
        })
      } finally {
        onFinishUpdatingProfile()
      }
    },
    [onFinishUpdatingProfile, onStartUpdatingProfile, s, updateProfile],
  )

  const handleAvatarChange = useCallback(
    async (file: Photo['file'], fileUri?: Photo['fileUri']) => {
      setProfilePhoto({ file, fileUri: fileUri || null })
      await handleUpdate({ file, urlType: UrlType.PhotoUrl })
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

  const debouncedGoBack = useDebouncedCallback(() => {
    if (navigation.isFocused() && navigation.canGoBack()) {
      navigation.goBack()
    }
  }, 50)

  const handleUploadPress = useCallback(() => {
    actionSheetRef.current?.show()
  }, [])

  const renderActionButtons = () => (
    <Row width="100%" justifyBetween>
      <ActionButton mr={4} onPress={debouncedGoBack.callback}>
        <ChevronIcon />
      </ActionButton>
      <Column justifyCenter>
        <Text color="textContrast" fontSize={16} numberOfLines={1} semiBold>
          {s('title')}
        </Text>
      </Column>
      <ActionButton mr={4} onPress={handleUploadPress}>
        <EditIcon />
      </ActionButton>
    </Row>
  )

  const renderContent = () => (
    <Column stretch>
      <TopContainer ml={5}>{renderActionButtons()}</TopContainer>
    </Column>
  )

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
              onFinish: async ({ assets, didCancel }) => {
                if (!didCancel && assets[0].uri) {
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
              onFinish: async ({ assets, didCancel }) => {
                if (!didCancel && assets[0].uri) {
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
          <AvatarContainer>
            <PhotoPicker
              photo={viewer?.profile?.avatar?.medium?.url}
              previewPhoto={profilePhoto.fileUri}
              onChange={handleAvatarChange}
            />
          </AvatarContainer>
        </BlankContainer>
      ) : (
        <ImageContainer source={{ uri: availableBackground }}>
          <StatusBar />

          <GradientLayer />

          <SafeAreaView top>
            <Column height={180}>{renderContent()}</Column>
          </SafeAreaView>

          {renderActions()}
          <AvatarContainer>
            <PhotoPicker
              photo={viewer?.profile?.avatar?.medium?.url}
              previewPhoto={profilePhoto.fileUri}
              onChange={handleAvatarChange}
            />
          </AvatarContainer>
        </ImageContainer>
      )}
    </>
  )
}

export default EditProfileHeader
