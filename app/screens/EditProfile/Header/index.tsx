import React, { ElementRef, useCallback, useMemo, useRef, useState } from 'react'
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

import Container from './Container'
import {
  ActionButton,
  AvatarContainer,
  ChevronIcon,
  EditIcon,
  StatusBar,
  Styles,
  TopContainer,
} from './styles'

type Props = {
  onFinishUpdatingProfile?: () => void
  onStartUpdatingProfile?: () => void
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
  const actionSheetRef = useRef<ElementRef<typeof ActionSheet>>(null)

  const [profilePhoto, setProfilePhoto] = useState<Photo>({ file: null, fileUri: null })
  const [backgroundPhoto, setBackgroundPhoto] = useState<Photo>({ file: null, fileUri: null })

  const [updateProfile] = useMutation(updateProfileMutation)
  const navigation = useNavigation()

  const { viewer } = useApp()
  const availableBackground = backgroundPhoto.fileUri || viewer?.profile?.background?.url
  const s = useScopedI18n('screen.editProfile')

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
        onStartUpdatingProfile?.()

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
        onFinishUpdatingProfile?.()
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

  const actionSheetOptions = useMemo(
    () =>
      compact([
        {
          label: t('screen.editProfile.photoPicker.action.upload'),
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
          label: t('screen.editProfile.photoPicker.action.take'),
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
          label: t('screen.editProfile.photoPicker.action.delete'),
          style: 'destructive',
          iconGlyph: trashIcon,
          iconProps: { width: 17, height: 18 },
          onPress: async () => {
            await handleBackgroundChange(null, null)
          },
        },
      ]),
    [availableBackground, handleBackgroundChange],
  )

  const debouncedGoBack = useDebouncedCallback(() => {
    if (navigation.isFocused() && navigation.canGoBack()) {
      navigation.goBack()
    }
  }, 50)

  const handleUploadPress = useCallback(() => {
    actionSheetRef.current?.show()
  }, [])

  const renderActionsBar = useMemo(
    () => (
      <Column stretch>
        <TopContainer ml={5}>
          <Row fullWidth justifyBetween>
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
        </TopContainer>
      </Column>
    ),
    [debouncedGoBack.callback, handleUploadPress, s],
  )

  // styled component with position and z-index is not working as expected
  return (
    <Container url={availableBackground}>
      <StatusBar />

      <SafeAreaView style={Styles.safeArea} top>
        <Column height={180}>{renderActionsBar}</Column>
      </SafeAreaView>

      <AvatarContainer>
        <PhotoPicker
          photo={viewer?.profile?.avatar?.medium?.url}
          previewPhoto={profilePhoto.fileUri}
          onChange={handleAvatarChange}
        />
      </AvatarContainer>

      <ActionSheet
        options={actionSheetOptions}
        ref={actionSheetRef}
        title={
          availableBackground
            ? t('screen.editProfile.photoPicker.phrase.changePhoto')
            : t('screen.editProfile.photoPicker.phrase.uploadPhoto')
        }
      />
    </Container>
  )
}

export default EditProfileHeader
