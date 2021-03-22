import { useMutation } from '@apollo/client'
import { StackScreenProps } from '@react-navigation/stack'
import React, { useMemo } from 'react'
import { Field, Form, FormRenderProps } from 'react-final-form'
import validate from 'validate.js'

import requestChangeEmailPasswordMutation from 'graphql/mutations/requestChangeEmailPassword.graphql'

import { Routes } from 'constants/navigation'

import t, { useScopedI18n } from 'services/i18n'
import { showError } from 'services/toast'

import Utils from 'utils'

import { useExtraScrollHeight } from 'hooks'

import { Button, Column, KeyboardAwareScrollView, Link, Row, Text, TextInput } from 'components/ui'

type Props = StackScreenProps<AuthStackParamList, Routes.ResetPassword> & {
  onFinish: (ok: boolean) => void
  onSignIn: () => void
}

enum FormFields {
  Email = 'email',
}

interface FormValues {
  [FormFields.Email]: string
}

function ResetPasswordScreen({ route, onFinish, onSignIn }: Props) {
  const { extraScrollHeight, onLayout } = useExtraScrollHeight()
  const [requestChangeEmailPassword] = useMutation(requestChangeEmailPasswordMutation)
  const s = useScopedI18n('screen.resetPassword')

  const initialValues = useMemo(
    () => ({
      [FormFields.Email]: route.params.email || '',
    }),
    [route],
  )

  const constraints = useMemo(
    () => ({
      [FormFields.Email]: {
        presence: {
          allowEmpty: false,
          message: `^${s('form.error.emailRequired')}`,
        },
        email: {
          email: true,
          message: `^${s('form.error.emailInvalid')}`,
        },
      },
    }),
    [s],
  )

  const onSubmit = async (values: FormValues) => {
    try {
      const response = await requestChangeEmailPassword({
        variables: {
          email: values[FormFields.Email],
        },
      })

      onFinish(response?.data?.requestChangeEmailPassword?.ok)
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
        <Field name={FormFields.Email}>
          {({ input: { value, onChange } }) => (
            <TextInput
              autoCapitalize="none"
              autoCorrect={false}
              disabled={submitting}
              error={errors[FormFields.Email]}
              keyboardType="email-address"
              label={s('form.label.email')}
              mb={6}
              value={value}
              onChange={onChange}
            />
          )}
        </Field>

        <Button loading={submitting} title={s('button.resetPassword')} onPress={handleSubmit} />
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
        {s('phrase.dontWorry.0')}
      </Text>

      <Text color="textSecondary" fontSize={4} bold>
        {s('phrase.dontWorry.1')}
      </Text>

      <Text color="textSecondary" fontSize={4} mb={7} bold>
        {s('phrase.dontWorry.2')}
      </Text>

      <Text mb={6}>{s('phrase.enterYourEmail')}</Text>

      <Form
        initialValues={initialValues}
        render={renderForm}
        validate={(values) => validate(values, constraints)}
        onSubmit={onSubmit}
      />

      <Row mt={6} alignCenter justifyCenter>
        <Text shrink>{s('phrase.iRemember')} </Text>
        <Link title={s('button.signIn')} onPress={onSignIn} />
      </Row>
    </KeyboardAwareScrollView>
  )
}

export default ResetPasswordScreen
