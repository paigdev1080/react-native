import React, { useCallback, useMemo } from 'react'
import { useMutation } from '@apollo/client'
import { StackScreenProps } from '@react-navigation/stack'
import { Field, Form, FormRenderProps } from 'react-final-form'
import validate from 'validate.js'

import upperCase from 'lodash/upperCase'

import signUpMutation from 'graphql/mutations/signUp.graphql'

import t, { useScopedI18n } from 'services/i18n'
import { showError } from 'services/toast'

import Utils from 'utils'

import { useExtraScrollHeight } from 'hooks'

import { Button, Column, KeyboardAwareScrollView, Text, TextInput } from 'components/ui'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onFinish?: (result?: { accessToken: string; refreshToken: string }) => void
  // onSignIn: (email: string) => void
}

enum FormFields {
  Login = 'login',
  PIN = 'pin',
  ConfirmPIN = 'repeatPIN',
}

interface FormValues {
  [FormFields.Login]: string
  [FormFields.PIN]: string
  [FormFields.ConfirmPIN]: string
}

// TODO: localize
function SignUpScreen({ onFinish, /* onSignIn */ route }: Props) {
  const { extraScrollHeight, onLayout } = useExtraScrollHeight()
  const [signUp] = useMutation(signUpMutation)
  const s = useScopedI18n('screen.signUp')

  const initialValues = useMemo(
    () => ({
      [FormFields.Login]: route.params?.email || '',
    }),
    [route],
  )

  const constraints = useMemo(
    () => ({
      [FormFields.Login]: {
        presence: {
          allowEmpty: false,
          message: `^${s('form.error.loginRequired')}`,
        },
      },
      [FormFields.PIN]: {
        presence: {
          allowEmpty: false,
          message: `^${s('form.error.pinRequired')}`,
        },
      },
      [FormFields.ConfirmPIN]: {
        presence: {
          allowEmpty: false,
          message: `^${s('form.error.confirmPINRequired')}`,
        },
        equality: {
          attribute: FormFields.PIN,
          message: `^${s('form.error.confirmPINNotEqual')}`,
        },
      },
    }),
    [s],
  )

  const handleFormSubmit = useCallback(
    async (values) => {
      try {
        const response = await signUp({
          variables: {
            login: values[FormFields.Login],
            pin: values[FormFields.PIN],
            withRefresh: true,
          },
        })

        onFinish?.(response?.data?.signUp)
      } catch (error) {
        showError({
          title: t('common.toastMessage.error.title'),
          message: Utils.Error.formatMessage(error.message),
        })
      }
    },
    [signUp, onFinish],
  )

  // const handleSignIn = () => {
  //   // onSignIn()
  // }

  const renderForm = useCallback(
    ({ form, submitting, handleSubmit }: FormRenderProps<FormValues>) => {
      const errors = Utils.Form.getFormErrors<FormValues>(form, FormFields)

      return (
        <Column mt={7}>
          <Field name={FormFields.Login}>
            {({ input: { value, onChange } }) => (
              <TextInput
                autoCapitalize="none"
                autoCorrect={false}
                disabled={submitting}
                error={errors[FormFields.Login]}
                label={s('form.label.login')}
                value={value}
                onChange={onChange}
              />
            )}
          </Field>
          <Field name={FormFields.PIN}>
            {({ input: { value, onChange } }) => (
              <TextInput
                autoCapitalize="none"
                autoCorrect={false}
                disabled={submitting}
                error={errors[FormFields.PIN]}
                keyboardType="number-pad"
                label={s('form.label.pin')}
                mt={6}
                value={value}
                secureTextEntry
                onChange={onChange}
              />
            )}
          </Field>
          <Field name={FormFields.ConfirmPIN}>
            {({ input: { value, onChange } }) => (
              <TextInput
                autoCapitalize="none"
                autoCorrect={false}
                disabled={submitting}
                error={errors[FormFields.ConfirmPIN]}
                keyboardType="number-pad"
                label={s('form.label.confirmPIN')}
                mt={6}
                value={value}
                secureTextEntry
                onChange={onChange}
              />
            )}
          </Field>

          <Button
            loading={submitting}
            mt={7}
            title={upperCase(s('button.signUp'))}
            onPress={handleSubmit}
          />
        </Column>
      )
    },
    [],
  )

  return (
    <KeyboardAwareScrollView
      extraScrollHeight={extraScrollHeight}
      px={5}
      py={6}
      onLayout={onLayout}
    >
      <Text color="textTitle" fontSize={6} bold>
        Sign up
      </Text>
      <Text color="textSecondary" mt={3}>
        Get an account and discover Sappchat!
      </Text>

      <Form
        initialValues={initialValues}
        render={renderForm}
        validate={(values) => validate(values, constraints)}
        onSubmit={handleFormSubmit}
      />
    </KeyboardAwareScrollView>
  )
}

SignUpScreen.defaultProps = {
  onFinish: undefined,
}

export default SignUpScreen
