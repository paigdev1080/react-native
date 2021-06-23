import React, { useCallback, useMemo, useState } from 'react'
import { useMutation } from '@apollo/client'
import { StackScreenProps } from '@react-navigation/stack'
import { Field, Form } from 'react-final-form'
import validate from 'validate.js'

import updateProfileMutation from 'graphql/mutations/updateProfile.graphql'

import { Routes } from 'constants/navigation'

import { UploadPhotoType } from 'services/api/handlers/uploader'
import { useApp } from 'services/app'
import t, { useScopedI18n } from 'services/i18n'
import { SafeAreaView } from 'services/safeArea'
import Shared from 'services/shared'
import { showError } from 'services/toast'

import Utils from 'utils'

import { useExtraScrollHeight } from 'hooks'

import { PhotoPicker } from 'components/blocks'
import { Button, Column, KeyboardAwareScrollView, Text, TextInput } from 'components/ui'

type Props = StackScreenProps<OnboardingStackParamList, Routes.SetupProfile> & {
  onFinish: () => void
}

enum FormFields {
  FirstName = 'firstName',
  LastName = 'lastName',
}

interface FormValues {
  [FormFields.FirstName]: string
  [FormFields.LastName]: string
}

interface Photo {
  file: App.File | null
  fileUri: App.File['uri'] | null
}

interface MutationVariables {
  firstName: string
  lastName: string
  photoUrl?: string
}

function SetupProfileScreen({ onFinish }: Props) {
  const [photo, setPhoto] = useState<Photo>({ file: null, fileUri: null })
  const { extraScrollHeight, onLayout } = useExtraScrollHeight()
  const { viewer } = useApp()
  const [updateProfile] = useMutation(updateProfileMutation)
  const s = useScopedI18n('screen.setupProfile')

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
        const response = await Shared.getApi().uploader.uploadPhoto({
          image: photo.file,
          type: UploadPhotoType.ProfilePhoto,
        })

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
      onFinish()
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

        <Button loading={submitting} title={s('button.next')} onPress={handleSubmit} />
      </Column>
    )
  }

  return (
    <KeyboardAwareScrollView
      extraScrollHeight={extraScrollHeight}
      px={5}
      py={6}
      onLayout={onLayout}
    >
      <SafeAreaView bottom>
        <Text color="textSecondary" fontSize={2} mb={5} bold>
          {s('phrase.greatSlogan')}
        </Text>

        <Text color="textNeutral" mb={6}>
          {s('phrase.description')}
        </Text>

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

export default SetupProfileScreen
