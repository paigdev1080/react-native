import React, { useCallback, useRef, useState } from 'react'
import { useMutation } from '@apollo/client'
import { StackScreenProps } from '@react-navigation/stack'
import { Field, Form } from 'react-final-form'

import { pencilIcon } from 'assets/images'

import updateProfileMutation from 'graphql/mutations/updateProfile.graphql'

import { useApp } from 'services/app'
import t, { useScopedI18n } from 'services/i18n'
import Shared from 'services/shared'
import { showError, showSuccess } from 'services/toast'

import Utils from 'utils'

import { GenericSheet, PhotoPicker } from 'components/blocks'
import { Column, Row, ScrollView, Text, TextInput } from 'components/ui'

import { EditStatusContainer, EditStatusIcon } from './styles'

type Props = StackScreenProps<Record<string, any | undefined>, string>

type Photo = {
  file: App.File | null
  fileUri: App.File['uri'] | null
}

function EditProfileScreen(props: Props) {
  const { viewer } = useApp()
  const [photo, setPhoto] = useState<Photo>({ file: null, fileUri: null })
  const [updateProfile] = useMutation(updateProfileMutation)
  const statusRef = useRef(null)

  const s = useScopedI18n('screen.editProfile')

  const nickname = Utils.User.getNickname(viewer)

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

  const handleEditStatus = useCallback(() => {
    statusRef.current?.show()
  }, [])

  return (
    <>
      <ScrollView p={6}>
        <PhotoPicker
          photo={viewer?.profile?.avatar?.medium?.url}
          previewPhoto={photo.fileUri}
          onChange={handlePhotoChange}
        />

        <Column mt={4} alignCenter>
          <Text fontSize={3} mb={2} numberOfLines={1} bold>
            {nickname}
          </Text>

          {/* <Row alignCenter>
            <Text mr={3} numberOfLines={1}>
              Your status here
            </Text>

            <EditStatusContainer onPress={handleEditStatus}>
              <EditStatusIcon glyph={pencilIcon} size={12} />
            </EditStatusContainer>
          </Row> */}
        </Column>
      </ScrollView>

      <GenericSheet
        ref={statusRef}
        renderContent={({ hide }) => (
          <Form
            initialValues={{ status: 'Kek' }}
            render={({ submitting }) => (
              <Field name="statusMessage">
                {({ input: { value, onChange } }) => (
                  <TextInput
                    disabled={submitting}
                    label="Current Status"
                    value={value}
                    onChange={onChange}
                  />
                )}
              </Field>
            )}
            onSubmit={() => console.log('submit')}
          />
        )}
        title={s('sheet.editStatusMessage.title')}
      />
    </>
  )
}

export default EditProfileScreen
