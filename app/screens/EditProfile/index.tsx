import { useMutation } from '@apollo/client'
import { StackScreenProps } from '@react-navigation/stack'
import React, { useCallback, useMemo, useState } from 'react'
import { Field, Form } from 'react-final-form'
import validate from 'validate.js'

import updateProfileMutation from 'graphql/mutations/updateProfile.graphql'

import { Routes } from 'constants/navigation'

import { useApp } from 'services/app'
import t, { useScopedI18n } from 'services/i18n'
import { SafeAreaView } from 'services/safeArea'
import Shared from 'services/shared'
import { showError, showSuccess } from 'services/toast'

import Utils from 'utils'

import { useExtraScrollHeight } from 'hooks'

import { PhotoPicker } from 'components/blocks'
import { Button, Column, KeyboardAwareScrollView, TextInput } from 'components/ui'

type Props = StackScreenProps<EditProfileStackParamList, Routes.EditProfile>

enum FormFields {
  FirstName = 'firstName',
  LastName = 'lastName',
}

interface FormValues {
  [FormFields.FirstName]: string
  [FormFields.LastName]: string
}

interface Photo {
  file: Files.File | null
  fileUri: Files.Uri | null
}

interface MutationVariables {
  firstName: string
  lastName: string
  photoUrl?: string
}

function EditProfileScreen(props: Props) {
  const [photo, setPhoto] = useState<Photo>({ file: null, fileUri: null })
  const { extraScrollHeight, onLayout } = useExtraScrollHeight()
  const { viewer } = useApp()
  const [updateProfile] = useMutation(updateProfileMutation)
  const s = useScopedI18n('screen.editProfile')

  const initialValues = useMemo(
    () => ({
      [FormFields.FirstName]: viewer?.profile?.firstName || '',
      [FormFields.LastName]: viewer?.profile?.lastName || '',
    }),
    [viewer],
  )

  const constraints = useMemo(
    () => ({
      [FormFields.FirstName]: {
        presence: {
          allowEmpty: false,
          message: `^${s('form.error.firstNameRequired')}`,
        },
      },
      [FormFields.LastName]: {
        presence: {
          allowEmpty: false,
          message: `^${s('form.error.lastNameRequired')}`,
        },
      },
    }),
    [s],
  )

  const onSubmit = async (values: FormValues) => {
    try {
      const variables: MutationVariables = {
        firstName: values[FormFields.FirstName],
        lastName: values[FormFields.LastName],
      }

      if (photo.file) {
        const response = await Shared.getApi().uploader.uploadProfilePhoto(photo.file)

        if (response.ok) {
          variables.photoUrl = response.url
        } else {
          showError({
            title: t('common.toastMessage.error.title'),
            message: response.message,
          })
        }
      }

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
  }

  const handlePhotoChange = useCallback((file: Photo['file'], fileUri?: Photo['fileUri']) => {
    setPhoto({ file, fileUri: fileUri || null })
  }, [])

  const renderForm = ({ form, submitting, handleSubmit }) => {
    const errors = Utils.Form.getFormErrors<FormValues>(form, FormFields)

    return (
      <Column>
        <PhotoPicker
          disabled={submitting}
          mb={6}
          photo={viewer?.profile?.avatar?.medium?.url}
          previewPhoto={photo.fileUri}
          onChange={handlePhotoChange}
        />

        <Field name={FormFields.FirstName}>
          {({ input: { value, onChange } }) => (
            <TextInput
              disabled={submitting}
              error={errors[FormFields.FirstName]}
              label={s('form.label.firstName')}
              mb={5}
              value={value}
              onChange={onChange}
            />
          )}
        </Field>

        <Field name={FormFields.LastName}>
          {({ input: { value, onChange } }) => (
            <TextInput
              disabled={submitting}
              error={errors[FormFields.LastName]}
              label={s('form.label.lastName')}
              mb={6}
              value={value}
              onChange={onChange}
            />
          )}
        </Field>

        <Button loading={submitting} title={s('button.save')} onPress={handleSubmit} />
      </Column>
    )
  }

  return (
    <KeyboardAwareScrollView
      contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}
      extraScrollHeight={extraScrollHeight}
      p={5}
      onLayout={onLayout}
    >
      <SafeAreaView stretch={false} bottom>
        <Form
          initialValues={initialValues}
          render={renderForm}
          validate={(values) => validate(values, constraints)}
          onSubmit={onSubmit}
        />
      </SafeAreaView>
    </KeyboardAwareScrollView>
  )
}

export default EditProfileScreen
