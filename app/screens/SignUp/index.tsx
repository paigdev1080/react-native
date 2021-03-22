import { useMutation } from '@apollo/client'
import { StackScreenProps } from '@react-navigation/stack'
import { createForm } from 'final-form'
import React, { useMemo } from 'react'
import { Field, Form, FormRenderProps } from 'react-final-form'
import useConstant from 'use-constant'
import validate from 'validate.js'

import { companyAppleIcon, companyGoogleIcon, companyLinkedInIcon } from 'assets/images'

import signUpByEmailMutation from 'graphql/mutations/signUpByEmail.graphql'

import { Routes } from 'constants/navigation'

import t, { useScopedI18n } from 'services/i18n'
import { showError } from 'services/toast'

import Utils from 'utils'

import { useExtraScrollHeight } from 'hooks'

import {
  Button,
  Column,
  HorizontalSeparator,
  Icon,
  KeyboardAwareScrollView,
  Link,
  Row,
  SocialButton,
  Text,
  TextInput,
} from 'components/ui'

type Props = StackScreenProps<AuthStackParamList, Routes.SignUp> & {
  onFinish: (ok: boolean) => void
  onSignIn: (email: string) => void
}

enum FormFields {
  Email = 'email',
}

interface FormValues {
  [FormFields.Email]: string
}

function SignUpScreen({ onFinish, onSignIn, route }: Props) {
  const { extraScrollHeight, onLayout } = useExtraScrollHeight()
  const [signUpByEmail] = useMutation(signUpByEmailMutation)
  const s = useScopedI18n('screen.signUp')

  const initialValues = useMemo(
    () => ({
      [FormFields.Email]: route.params?.email || '',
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
      const response = await signUpByEmail({
        variables: Utils.Data.pickExisting({
          email: values[FormFields.Email],
        }),
      })

      onFinish(response?.data?.signUpByEmail?.ok)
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

  const handleSignIn = () => {
    const email = form.getState().values[FormFields.Email]
    onSignIn(email)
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
              mb={6}
              value={value}
              onChange={onChange}
            />
          )}
        </Field>

        <Button loading={submitting} title={s('button.signUp')} onPress={handleSubmit} />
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
        <Text>{s('phrase.alreadyHaveAccount')} </Text>
        <Link title={s('button.signIn')} onPress={handleSignIn} />
      </Row>

      <Form form={form} render={renderForm} onSubmit={onSubmit} />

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

export default SignUpScreen
