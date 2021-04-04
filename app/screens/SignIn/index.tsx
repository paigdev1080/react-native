import React, { useCallback, useMemo, useState } from 'react'
import { useMutation } from '@apollo/client'
import { StackScreenProps } from '@react-navigation/stack'
import { Field, Form, FormRenderProps } from 'react-final-form'
import validate from 'validate.js'

import upperCase from 'lodash/upperCase'

import signInMutation from 'graphql/mutations/signIn.graphql'

import t, { useScopedI18n } from 'services/i18n'
import { showError } from 'services/toast'

import Utils from 'utils'

import { useExtraScrollHeight } from 'hooks'

import { EyeButton } from 'components/blocks'
import {
  Button,
  Column,
  FieldBottom,
  KeyboardAwareScrollView,
  Text,
  TextInput,
} from 'components/ui'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onFinish?: (tokens?: { accessToken: string; refreshToken: string }) => void
}

enum FormFields {
  Login = 'login',
  PIN = 'PIN',
}

interface FormValues {
  [FormFields.Login]: string
  [FormFields.PIN]: string
}

// TODO: temp screen
function SignInScreen({ onFinish }: Props) {
  const { extraScrollHeight, onLayout } = useExtraScrollHeight()
  const [securePassword, setSecurePassword] = useState(true)
  const [signIn] = useMutation(signInMutation)
  const s = useScopedI18n('screen.signIn')

  const constraints = useMemo(
    () => ({
      [FormFields.Login]: {
        presence: {
          allowEmpty: false,
          message: `^Login is required`,
        },
      },
      [FormFields.PIN]: {
        presence: {
          allowEmpty: false,
          message: `^PIN is required`,
        },
      },
    }),
    [],
  )

  const handleFormSubmit = useCallback(
    async (values: FormValues) => {
      try {
        const response = await signIn({
          variables: {
            login: values[FormFields.Login],
            pin: values[FormFields.PIN],
            withRefresh: true,
          },
        })

        onFinish?.(response?.data?.signIn)
      } catch (error) {
        showError({
          title: t('common.toastMessage.error.title'),
          message: Utils.Error.formatMessage(error.message),
        })
      }
    },
    [signIn, onFinish],
  )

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
                label={s('form.label.email')}
                value={value}
                errorHidden
                onChange={onChange}
              />
            )}
          </Field>
          <FieldBottom error={errors[FormFields.Login]} mt={3} />

          <Field name={FormFields.PIN}>
            {({ input: { value, onChange } }) => (
              <TextInput
                autoCapitalize="none"
                disabled={submitting}
                error={errors[FormFields.PIN]}
                keyboardType="decimal-pad"
                label={s('form.label.password')}
                mt={6}
                returnKeyType="go"
                rightAccessory={() => (
                  <EyeButton
                    active={!securePassword}
                    onPress={() => {
                      setSecurePassword((prevState) => !prevState)
                    }}
                  />
                )}
                secureTextEntry={securePassword}
                value={value}
                errorHidden
                onChange={onChange}
              />
            )}
          </Field>
          <FieldBottom error={errors[FormFields.PIN]} mt={3} />

          <Button
            loading={submitting}
            mt={7}
            title={upperCase(s('button.signIn'))}
            onPress={handleSubmit}
          />
        </Column>
      )
    },
    [s, securePassword],
  )

  return (
    <KeyboardAwareScrollView
      extraScrollHeight={extraScrollHeight}
      px={5}
      py={6}
      onLayout={onLayout}
    >
      <Text color="textTitle" fontSize={6} bold>
        Sign in
      </Text>
      <Text color="textSecondary" mt={3}>
        Start discovering Sappchat!
      </Text>

      <Form
        render={renderForm}
        validate={(values) => validate(values, constraints)}
        onSubmit={handleFormSubmit}
      />
    </KeyboardAwareScrollView>
  )
}

SignInScreen.defaultProps = {
  onFinish: undefined,
}

export default SignInScreen
