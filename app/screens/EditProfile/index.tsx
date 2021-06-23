import React, { useCallback, useState } from 'react'
import { useMutation } from '@apollo/client'

import isEmpty from 'lodash/isEmpty'

import { pencilIcon } from 'assets/images'

import updateProfileMutation from 'graphql/mutations/updateProfile.graphql'

import { UploadPhotoType } from 'services/api/handlers/uploader'
import { useApp } from 'services/app'
import t, { useScopedI18n } from 'services/i18n'
import Shared from 'services/shared'
import { showError, showSuccess } from 'services/toast'

import Utils from 'utils'

import { PhotoPicker } from 'components/blocks'
import { Column, Row, ScrollView, Text } from 'components/ui'

import StatusForm from './StatusForm'
import { EditStatusContainer, EditStatusIcon } from './styles'

type Photo = {
  file: App.File | null
  fileUri: App.File['uri'] | null
}

enum UrlType {
  PhotoUrl = 'photoUrl',
  BackgroundUrl = 'backgroundUrl',
}

function EditProfileScreen() {
  const [profilePhoto, setProfilePhoto] = useState<Photo>({ file: null, fileUri: null })
  const [backgroundPhoto, setBackgroundPhoto] = useState<Photo>({ file: null, fileUri: null })
  const [statusFormVisible, setStatusFormVisible] = useState(false)
  const [updatingProfile, setUpdatingProfile] = useState(false)

  const [updateProfile] = useMutation(updateProfileMutation)
  const { viewer } = useApp()
  const s = useScopedI18n('screen.editProfile')

  const nickname = Utils.User.getNickname(viewer)
  const storedStatus = viewer?.profile?.statusMessage || ''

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
        setUpdatingProfile(true)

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
        setStatusFormVisible(false)
        setUpdatingProfile(false)
      }
    },
    [s, updateProfile],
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

  return (
    <>
      <ScrollView p={6}>
        <PhotoPicker
          photo={viewer?.profile?.avatar?.medium?.url}
          previewPhoto={profilePhoto.fileUri}
          onChange={handleAvatarChange}
        />
        <PhotoPicker
          photo={viewer?.profile?.background?.url}
          previewPhoto={backgroundPhoto.fileUri}
          onChange={handleBackgroundChange}
        />

        <Column mt={4} alignCenter>
          <Text fontSize={3} mb={2} numberOfLines={1} bold>
            {nickname}
          </Text>

          <Row height={24} mx={6} alignCenter>
            <Text mr={storedStatus ? 3 : 0} numberOfLines={1}>
              {storedStatus}
            </Text>
            <EditStatusContainer
              hasStatus={!!storedStatus}
              onPress={() => {
                setStatusFormVisible(true)
              }}
            >
              <EditStatusIcon glyph={pencilIcon} size={12} />
            </EditStatusContainer>
          </Row>
        </Column>
      </ScrollView>
      <StatusForm
        loading={updatingProfile}
        status={storedStatus}
        visible={statusFormVisible}
        onHide={() => {
          setStatusFormVisible(false)
        }}
        onSubmit={handleUpdate}
      />
    </>
  )
}

export default EditProfileScreen
