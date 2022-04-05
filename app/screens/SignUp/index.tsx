import React, { useCallback, useMemo } from 'react'
import { StackScreenProps } from '@react-navigation/stack'
import { Field, Form, FormRenderProps } from 'react-final-form'
import validate from 'validate.js'

import upperCase from 'lodash/upperCase'

import { lockIcon, personIcon } from 'assets/images'

import { LOGIN_MIN_LENGTH, LOGIN_REGEX, PIN_LENGTH } from 'constants/values'

import { useScopedI18n } from 'services/i18n'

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
  onFinish?: (result?: { login: string; pin: string }) => void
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
        format: {
          pattern: LOGIN_REGEX,
          message: `^${s('form.error.loginRegex', { minLength: LOGIN_MIN_LENGTH })}`,
        },
      },
      [FormFields.PIN]: {
        presence: {
          allowEmpty: false,
          message: `^${s('form.error.pinRequired')}`,
        },
        length: {
          is: PIN_LENGTH,
          message: `^${s('form.error.pinIncorrectLength', {
            pinLength: PIN_LENGTH,
          })}`,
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
      onFinish?.({
        login: values[FormFields.Login],
        pin: values[FormFields.PIN],
      })
    },
    [onFinish],
  )

  const renderForm = useCallback(
    ({ form, handleSubmit }: FormRenderProps<FormValues>) => {
      const errors = Utils.Form.getFormErrors<FormValues>(form, FormFields)

      return (
        <Column pt={7} justifyBetween stretch>
          <Column>
            <Field name={FormFields.Login}>
              {({ input: { value, onChange } }) => (
                <TextInput
                  autoCapitalize="none"
                  autoCorrect={false}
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

          <Column mt={6}>
            <Button title={upperCase(s('button.signUp'))} onPress={handleSubmit} />
            <Row mt={6} justifyCenter>
              <Text numberOfLines={1}>{s('phrase.alreadyHaveAccount')}</Text>
              <Link ml={1} title={s('button.signIn')} semiBold onPress={onSignIn} />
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
      <Text fontSize={3} semiBold>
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
