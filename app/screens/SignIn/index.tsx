import { useMutation } from '@apollo/client'
import { StackScreenProps } from '@react-navigation/stack'
import { createForm } from 'final-form'
import React, { useMemo, useState } from 'react'
import { Field, Form, FormRenderProps } from 'react-final-form'
import useConstant from 'use-constant'
import validate from 'validate.js'

import { companyAppleIcon, companyGoogleIcon, companyLinkedInIcon } from 'assets/images'

import signInByEmailMutation from 'graphql/mutations/signInByEmail.graphql'

import { Routes } from 'constants/navigation'
import { PASSWORD_PATTERN } from 'constants/values'

import t, { useScopedI18n } from 'services/i18n'
import { set } from 'services/store/session'
import { showError } from 'services/toast'

import Utils from 'utils'

import { useExtraScrollHeight } from 'hooks'

import { EyeButton } from 'components/blocks'
import {
  Button,
  Column,
  FieldBottom,
  HorizontalSeparator,
  Icon,
  KeyboardAwareScrollView,
  Link,
  Row,
  SocialButton,
  Text,
  TextInput,
} from 'components/ui'

type Props = StackScreenProps<AuthStackParamList, Routes.SignIn> & {
  onResetPassword: (email: string) => void
  onSignUp: (email: string) => void
}

enum FormFields {
  Email = 'email',
  Password = 'password',
}

interface FormValues {
  [FormFields.Email]: string
  [FormFields.Password]: string
}

function SignInScreen({ route, onResetPassword, onSignUp }: Props) {
  const { extraScrollHeight, onLayout } = useExtraScrollHeight()
  const [securePassword, setSecurePassword] = useState(true)
  const [signInByEmail] = useMutation(signInByEmailMutation)
  const s = useScopedI18n('screen.signIn')

  const initialValues = useMemo(
    () => ({
      [FormFields.Email]: route.params?.email || '',
      [FormFields.Password]: '',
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
      [FormFields.Password]: {
        presence: {
          allowEmpty: false,
          message: `^${s('form.error.passwordRequired')}`,
        },
        format: {
          pattern: PASSWORD_PATTERN,
          message: `^${s('form.error.passwordInvalid')}`,
        },
      },
    }),
    [s],
  )

  const onSubmit = async (values: FormValues) => {
    try {
      const response = await signInByEmail({
        variables: {
          email: values[FormFields.Email],
          password: values[FormFields.Password],
          withRefresh: true,
        },
      })

      set({
        accessToken: response.data.signInByEmail.accessToken,
        refreshToken: response.data.signInByEmail.refreshToken,
      })
    } catch (error) {
      showError({
        title: t('common.toastMessage.error.title'),
        message: Utils.Error.formatMessage(error.message),
      })
    }
  }

  const form = useConstant(() =>
    createForm({
      initialValues,
      onSubmit,
      validate: (values) => validate(values, constraints),
    }),
  )

  const handleEyePress = () => {
    setSecurePassword((prevState) => !prevState)
  }

  const handleSignUp = () => {
    const email = form.getState().values[FormFields.Email]
    onSignUp(email)
  }

  const handleResetPassword = () => {
    const email = form.getState().values[FormFields.Email]
    onResetPassword(email)
  }

  const renderForm = ({ submitting, handleSubmit }: FormRenderProps<FormValues>) => {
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
              value={value}
              errorHidden
              siblingBelow
              onChange={onChange}
            />
          )}
        </Field>

        <Field name={FormFields.Password}>
          {({ input: { value, onChange } }) => (
            <TextInput
              autoCapitalize="none"
              disabled={submitting}
              error={errors[FormFields.Password]}
              label={s('form.label.password')}
              returnKeyType="go"
              rightAccessory={() => <EyeButton active={!securePassword} onPress={handleEyePress} />}
              secureTextEntry={securePassword}
              value={value}
              errorHidden
              siblingAbove
              onChange={onChange}
            />
          )}
        </Field>

        <FieldBottom error={errors[FormFields.Email] || errors[FormFields.Password]} mt={3} />

        <Button loading={submitting} mt={6} title={s('button.signIn')} onPress={handleSubmit} />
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
      <Row mb={6} alignCenter>
        <Text>{s('phrase.dontHaveAccount')} </Text>
        <Link title={s('button.signUp')} onPress={handleSignUp} />
      </Row>

      <Form form={form} render={renderForm} onSubmit={onSubmit} />

      <Row mt={6} alignCenter justifyCenter>
        <Text shrink>{s('phrase.forgotPassword')} </Text>
        <Link title={s('button.resetPassword')} onPress={handleResetPassword} />
      </Row>

      <HorizontalSeparator my={7} title={s('phrase.or')} />

      <SocialButton
        icon={() => <Icon glyph={companyAppleIcon} height={26} width={21} />}
        mb={5}
        title={s('button.withApple')}
      />

      <SocialButton
        icon={() => <Icon glyph={companyGoogleIcon} height={26} width={21} />}
        mb={5}
        title={s('button.withGoogle')}
      />

      <SocialButton
        icon={() => <Icon glyph={companyLinkedInIcon} size={24} />}
        title={s('button.withLinkedIn')}
      />
    </KeyboardAwareScrollView>
  )
}

export default SignInScreen
