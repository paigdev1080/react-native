import React, { ElementRef, useCallback, useRef, useState } from 'react'
import { useMutation } from '@apollo/client'
import { Field, Form } from 'react-final-form'

import assign from 'lodash/assign'
import isNull from 'lodash/isNull'
import isString from 'lodash/isString'

import { pencilIcon } from 'assets/images'

import updateProfileMutation from 'graphql/mutations/updateProfile.graphql'

import { useApp } from 'services/app'
import t, { useScopedI18n } from 'services/i18n'
import Shared from 'services/shared'
import { showError, showSuccess } from 'services/toast'

import Utils from 'utils'

import { GenericSheet, PhotoPicker } from 'components/blocks'
import { Button, Column, Row, ScrollView, Text, TextInput } from 'components/ui'

import { EditStatusContainer, EditStatusIcon } from './styles'

type Photo = {
  file: App.File | null
  fileUri: App.File['uri'] | null
}

enum FormFields {
  StatusMessage = 'statusMessage',
}

type FormValues = {
  [FormFields.StatusMessage]: string
}

function EditProfileScreen() {
  const { viewer } = useApp()
  const [photo, setPhoto] = useState<Photo>({ file: null, fileUri: null })
  const [updateProfile] = useMutation(updateProfileMutation)
  const statusRef = useRef<ElementRef<typeof GenericSheet>>(null)
  const storedStatus = viewer?.profile?.statusMessage || ''

  const s = useScopedI18n('screen.editProfile')

  const nickname = Utils.User.getNickname(viewer)

  const handleUpdate = useCallback(
    async ({ file, statusMessage }: { file?: Photo['file']; statusMessage?: string }) => {
      let photoUrl = null

      if (file) {
        const response = await Shared.getApi().uploader.uploadProfilePhoto(file)

        if (response.ok) {
          photoUrl = response.url
        } else {
          showError({
            title: t('common.toastMessage.error.title'),
            message: response.message,
          })
        }
      }

      if (!isNull(file) && !photoUrl && !isString(statusMessage)) {
        return
      }

      try {
        await updateProfile({
          variables: assign(
            {},
            isNull(file) || photoUrl ? { photoUrl } : {},
            isString(statusMessage) && { statusMessage },
          ),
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
      }
    },
    [s, updateProfile],
  )

  const handlePhotoChange = useCallback(
    (file: Photo['file'], fileUri?: Photo['fileUri']) => {
      setPhoto({ file, fileUri: fileUri || null })
      handleUpdate({ file })
    },
    [handleUpdate],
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

          <Row height={24} mx={6} alignCenter>
            <Text mr={storedStatus ? 3 : 0} numberOfLines={1}>
              {storedStatus}
            </Text>

            <EditStatusContainer hasStatus={!!storedStatus} onPress={handleEditStatus}>
              <EditStatusIcon glyph={pencilIcon} size={12} />
            </EditStatusContainer>
          </Row>
        </Column>
      </ScrollView>

      <GenericSheet
        ref={statusRef}
        renderContent={({ hide }) => (
          <Form
            initialValues={{ [FormFields.StatusMessage]: storedStatus }}
            render={({ submitting, handleSubmit }) => (
              <Column>
                <Field name={FormFields.StatusMessage}>
                  {({ input: { value, onChange } }) => (
                    <TextInput
                      disabled={submitting}
                      label={s('sheet.editStatusMessage.form.label.statusMessage')}
                      value={value}
                      onChange={onChange}
                    />
                  )}
                </Field>

                <Row mt={6} justifyCenter>
                  <Button
                    title={s('sheet.editStatusMessage.button.cancel')}
                    secondary
                    small
                    onPress={hide}
                  />

                  <Button
                    disabled={submitting}
                    ml={4}
                    title={s('sheet.editStatusMessage.button.update')}
                    small
                    tertiary
                    onPress={handleSubmit}
                  />
                </Row>
              </Column>
            )}
            onSubmit={async (values: FormValues) => {
              hide()
              await handleUpdate({ statusMessage: values.statusMessage })
            }}
          />
        )}
        title={s('sheet.editStatusMessage.title')}
      />
    </>
  )
}

export default EditProfileScreen
