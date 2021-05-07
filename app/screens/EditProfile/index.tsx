import React, { useCallback, useState } from 'react'
import { useMutation } from '@apollo/client'
import { StackScreenProps } from '@react-navigation/stack'

import updateProfileMutation from 'graphql/mutations/updateProfile.graphql'

import { useApp } from 'services/app'
import t, { useScopedI18n } from 'services/i18n'
import Shared from 'services/shared'
import { showError, showSuccess } from 'services/toast'

import Utils from 'utils'

import { PhotoPicker } from 'components/blocks'
import { ScrollView } from 'components/ui'

type Props = StackScreenProps<Record<string, any | undefined>, string>

type Photo = {
  file: App.File | null
  fileUri: App.File['uri'] | null
}

function EditProfileScreen(props: Props) {
  const { viewer } = useApp()
  const [photo, setPhoto] = useState<Photo>({ file: null, fileUri: null })
  const [updateProfile] = useMutation(updateProfileMutation)

  const s = useScopedI18n('screen.editProfile')

  const updatePhoto = useCallback(
    async (file?: Photo['file']) => {
      const variables = {
        photoUrl: null,
      }

      if (file) {
        const response = await Shared.getApi().uploader.uploadProfilePhoto(file)

        if (response.ok) {
          variables.photoUrl = response.url
        } else {
          showError({
            title: t('common.toastMessage.error.title'),
            message: response.message,
          })
        }
      }

      try {
        await updateProfile({ variables })

        showSuccess({
          title: s('toastMessage.profileChanged.title'),
          message: s('toastMessage.profileChanged.message'),
        })
      } catch (error) {
        showError({
          title: t('common.toastMessage.error.title'),
          message: Utils.Error.formatMessage(error.message),
        })
      }
    },
    [s, updateProfile],
  )

  const handlePhotoChange = useCallback(
    (file: Photo['file'], fileUri?: Photo['fileUri']) => {
      setPhoto({ file, fileUri: fileUri || null })
      updatePhoto(file)
    },
    [updatePhoto],
  )

  return (
    <ScrollView p={6}>
      <PhotoPicker
        photo={viewer?.profile?.avatar?.medium?.url}
        previewPhoto={photo.fileUri}
        onChange={handlePhotoChange}
      />
    </ScrollView>
  )
}

export default EditProfileScreen
