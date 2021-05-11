import React, { useCallback, useMemo } from 'react'
import { pick } from '@styled-system/props'
import { Field, Form, FormRenderProps } from 'react-final-form'
import { MarginProps } from 'styled-system'
import validate from 'validate.js'

import upperCase from 'lodash/upperCase'

import { lockIcon, personIcon } from 'assets/images'

import { useScopedI18n } from 'services/i18n'

import Utils from 'utils'

import { Button, Column, Icon, PinInput, TextInput } from 'components/ui'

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

type Props = MarginProps & {
  loading?: boolean
  submitDisabled?: boolean
  onFinish?: (values: FormValues) => void
}

function MemoRestoreScreenForm({ loading, submitDisabled, onFinish, ...rest }: Props) {
  const s = useScopedI18n('screen.memoRestore')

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

  const renderForm = useCallback(
    ({ form, handleSubmit }: FormRenderProps<FormValues>) => {
      const errors = Utils.Form.getFormErrors<FormValues>(form, FormFields)

      return (
        <>
          <Column>
            <Field name={FormFields.Login}>
              {({ input: { value, onChange } }) => (
                <TextInput
                  autoCapitalize="none"
                  autoCorrect={false}
                  disabled={loading}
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
                  disabled={loading}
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
                  disabled={loading}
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
          <Button
            disabled={submitDisabled}
            loading={loading}
            title={upperCase(s('button.restore'))}
            onPress={handleSubmit}
          />
        </>
      )
    },
    [loading, s, submitDisabled],
  )

  const handleFinish = useCallback(
    (values) => {
      onFinish?.(values)
    },
    [onFinish],
  )

  return (
    <Column {...pick(rest)} justifyBetween stretch>
      <Form
        render={renderForm}
        validate={(values) => validate(values, constraints)}
        onSubmit={handleFinish}
      />
    </Column>
  )
}

MemoRestoreScreenForm.defaultProps = {
  loading: false,
  submitDisabled: false,
  onFinish: undefined,
}

export default MemoRestoreScreenForm
