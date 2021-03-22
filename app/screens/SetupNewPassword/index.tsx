import { useMutation } from '@apollo/client'
import { StackScreenProps } from '@react-navigation/stack'
import React, { useMemo, useState } from 'react'
import { Field, Form, FormRenderProps } from 'react-final-form'
import validate from 'validate.js'

import changeEmailPasswordMutation from 'graphql/mutations/changeEmailPassword.graphql'

import { Routes } from 'constants/navigation'
import {
  PASSWORD_MIN_CHARACTER_COUNT,
  PASSWORD_MIN_LENGTH,
  PASSWORD_MIN_NUMBER_COUNT,
  PASSWORD_MIN_UPPERCASE_LETTER_COUNT,
  PASSWORD_PATTERN,
} from 'constants/values'

import t, { useScopedI18n } from 'services/i18n'
import { showError, showSuccess } from 'services/toast'

import Utils from 'utils'

import { useExtraScrollHeight } from 'hooks'

import { EyeButton } from 'components/blocks'
import { Button, Column, KeyboardAwareScrollView, Text, TextInput } from 'components/ui'

type Props = StackScreenProps<AuthStackParamList, Routes.SetupNewPassword> & {
  onFinish: (ok: boolean) => void
}

enum FormFields {
  Password = 'password',
  ConfirmPassword = 'confirmPassword',
}

interface FormValues {
  [FormFields.Password]: string
  [FormFields.ConfirmPassword]: string
}

function SetupNewPasswordScreen({ route, onFinish }: Props) {
  const { extraScrollHeight, onLayout } = useExtraScrollHeight()
  const [securePassword, setSecurePassword] = useState(true)
  const [changeEmailPassword] = useMutation(changeEmailPasswordMutation)
  const s = useScopedI18n('screen.setupNewPassword')
  const token = route.params?.token

  const initialValues = useMemo(
    () => ({
      [FormFields.Password]: '',
      [FormFields.ConfirmPassword]: '',
    }),
    [],
  )

  const constraints = useMemo(
    () => ({
      [FormFields.Password]: {
        presence: {
          presence: true,
          message: `^${s('form.error.passwordRequired')}`,
        },
        format: {
          pattern: PASSWORD_PATTERN,
          message: `^${s('form.error.passwordInvalid')}`,
        },
      },
      [FormFields.ConfirmPassword]: {
        presence: {
          presence: true,
          message: `^${s('form.error.confirmPasswordRequired')}`,
        },
        format: {
          pattern: PASSWORD_PATTERN,
          message: `^${s('form.error.confirmPasswordInvalid')}`,
        },
        equality: {
          attribute: FormFields.Password,
          message: `^${s('form.error.confirmPasswordDoesntMatch')}`,
        },
      },
    }),
    [s],
  )

  const handleEyePress = () => {
    setSecurePassword((prevState) => !prevState)
  }

  const onSubmit = async (values: FormValues) => {
    try {
      const response = await changeEmailPassword({
        variables: Utils.Data.pickExisting({
          token,
          password: values[FormFields.Password],
        }),
      })

      const ok = response?.data?.changeEmailPassword?.ok

      if (ok) {
        showSuccess({
          title: s('toastMessage.passwordChanged.title'),
          message: s('toastMessage.passwordChanged.message'),
        })
      }

      onFinish(ok)
    } catch (error) {
      showError({
        title: t('common.toastMessage.error.title'),
        message: Utils.Error.formatMessage(error.message),
      })
    }
  }

  const renderForm = ({ form, submitting, handleSubmit }: FormRenderProps<FormValues>) => {
    const errors = Utils.Form.getFormErrors<FormValues>(form, FormFields)

    return (
      <Column>
        <Field name={FormFields.Password}>
          {({ input: { value, onChange } }) => (
            <TextInput
              autoCapitalize="none"
              disabled={submitting}
              error={errors[FormFields.Password]}
              label={s('form.label.password')}
              mb={5}
              rightAccessory={() => <EyeButton active={!securePassword} onPress={handleEyePress} />}
              secureTextEntry={securePassword}
              value={value}
              onChange={onChange}
            />
          )}
        </Field>

        <Field name={FormFields.ConfirmPassword}>
          {({ input: { value, onChange } }) => (
            <TextInput
              autoCapitalize="none"
              disabled={submitting}
              error={errors[FormFields.ConfirmPassword]}
              label={s('form.label.confirmPassword')}
              mb={6}
              returnKeyType="go"
              rightAccessory={() => <EyeButton active={!securePassword} onPress={handleEyePress} />}
              secureTextEntry={securePassword}
              value={value}
              onChange={onChange}
            />
          )}
        </Field>

        <Button loading={submitting} title={s('button.changePassword')} onPress={handleSubmit} />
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
      <Text color="textSecondary" fontSize={4} bold>
        {s('phrase.timeToCreateNewPassword.0')}
      </Text>

      <Text color="textSecondary" fontSize={4} bold>
        {s('phrase.timeToCreateNewPassword.1')}
      </Text>

      <Text color="textSecondary" fontSize={4} mb={7} bold>
        {s('phrase.timeToCreateNewPassword.2')}
      </Text>

      <Text mb={6}>
        {s('phrase.constraints', {
          minLength: PASSWORD_MIN_LENGTH,
          minNumberCount: PASSWORD_MIN_NUMBER_COUNT,
          minCharacterCount: PASSWORD_MIN_CHARACTER_COUNT,
          minUppercaseLetterCount: PASSWORD_MIN_UPPERCASE_LETTER_COUNT,
        })}
      </Text>

      <Form
        initialValues={initialValues}
        render={renderForm}
        validate={(values) => validate(values, constraints)}
        onSubmit={onSubmit}
      />
    </KeyboardAwareScrollView>
  )
}

export default SetupNewPasswordScreen
