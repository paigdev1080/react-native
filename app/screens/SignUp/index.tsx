import React, { useCallback, useMemo } from 'react'
import { useMutation } from '@apollo/client'
import { StackScreenProps } from '@react-navigation/stack'
import { Field, Form, FormRenderProps } from 'react-final-form'
import validate from 'validate.js'

import upperCase from 'lodash/upperCase'

import { checkmarkIcon, lockIcon, personIcon } from 'assets/images'

import signUpMutation from 'graphql/mutations/signUp.graphql'

import t, { useScopedI18n } from 'services/i18n'
import { showError } from 'services/toast'

import Utils from 'utils'

import { useExtraScrollHeight } from 'hooks'

import {
  Button,
  Column,
  Icon,
  KeyboardAwareScrollView,
  Link,
  PinInput,
  Row,
  Text,
  TextInput,
} from 'components/ui'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onFinish?: (result?: { accessToken: string; refreshToken: string }) => void
  onSignIn?: () => void
}

enum FormFields {
  Login = 'login',
  PIN = 'pin',
  ConfirmPIN = 'confirmPIN',
}

interface FormValues {
  [FormFields.Login]: string
  [FormFields.PIN]: string
  [FormFields.ConfirmPIN]: string
}

function SignUpScreen({ onFinish, onSignIn, route }: Props) {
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

  const renderForm = useCallback(
    ({ form, submitting, handleSubmit }: FormRenderProps<FormValues>) => {
      const errors = Utils.Form.getFormErrors<FormValues>(form, FormFields)

      return (
        <Column pt={7} justifyBetween stretch>
          <Column>
            <Field name={FormFields.Login}>
              {({ input: { value, onChange } }) => (
                <TextInput
                  autoCapitalize="none"
                  autoCorrect={false}
                  disabled={submitting}
                  error={errors[FormFields.Login]}
                  label={s('form.label.login')}
                  leftAccessory={() => <Icon glyph={personIcon} size={24} />}
                  value={value}
                  onChange={onChange}
                />
              )}
            </Field>
            <Field name={FormFields.PIN}>
              {({ input: { value, onChange } }) => (
                <PinInput
                  disabled={submitting}
                  error={errors[FormFields.PIN]}
                  label={s('form.label.pin')}
                  leftAccessory={() => <Icon glyph={lockIcon} size={24} />}
                  mt={6}
                  value={value}
                  onChange={onChange}
                />
              )}
            </Field>
            <Field name={FormFields.ConfirmPIN}>
              {({ input: { value, onChange } }) => (
                <PinInput
                  disabled={submitting}
                  error={errors[FormFields.ConfirmPIN]}
                  label={s('form.label.confirmPIN')}
                  leftAccessory={() => <Icon glyph={lockIcon} size={24} />}
                  mt={6}
                  value={value}
                  onChange={onChange}
                />
              )}
            </Field>
          </Column>

          <Column>
            <Button
              loading={submitting}
              title={upperCase(s('button.signUp'))}
              onPress={handleSubmit}
            />
            <Row mt={6} justifyCenter>
              <Text numberOfLines={1}>{s('phrase.alreadyHaveAccount')}</Text>
              <Link ml={1} title={s('button.signIn')} bold onPress={onSignIn} />
            </Row>
          </Column>
        </Column>
      )
    },
    [s, onSignIn],
  )

  return (
    <KeyboardAwareScrollView
      contentContainerStyle={{ flex: 1 }}
      extraScrollHeight={extraScrollHeight}
      px={5}
      py={6}
      onLayout={onLayout}
    >
      <Text color="textTitle" fontSize={6} bold>
        {s('phrase.signUp')}
      </Text>
      <Text color="textSecondary" mt={3}>
        {s('phrase.getAnAccount')}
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
