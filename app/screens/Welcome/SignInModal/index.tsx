import React, {
  ElementRef,
  forwardRef,
  useCallback,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react'
import { Platform } from 'react-native'
import { Field, Form } from 'react-final-form'
import KeyboardSpacer from 'react-native-keyboard-spacer'
import validate from 'validate.js'

import { eyeFilledIcon, lockFilledIcon, smartphoneIcon } from 'assets/images'

import { useScopedI18n } from 'services/i18n'

import Utils from 'utils'

import { BottomSheet, Column, Icon, Link, Row, Text } from 'components/ui'

import { AccessoryContainer, EyeButton, FieldContainer, PinInput, TextInput } from './styles'

enum FormFields {
  Login = 'login',
  PIN = 'pin',
}

type FormValues = {
  [FormFields.Login]: string
  [FormFields.PIN]: string
}

type Props = {
  loading?: boolean
  onClose?: () => void
  onFinish?: (values: FormValues) => void
  onForgotPIN?: () => void
}

type Ref = ElementRef<typeof BottomSheet>

const WelcomeScreenSignInModal = forwardRef<Ref, Props>(
  ({ loading, onClose, onFinish, onForgotPIN }: Props, ref) => {
    const sheetRef = useRef<any>(null)
    const [pinHidden, setPinHidden] = useState(true)

    const s = useScopedI18n('screen.welcome')

    const spacer = useMemo(() => {
      // TODO: extract to component
      if (Platform.OS === 'ios') {
        return <KeyboardSpacer />
      }

      return <></>
    }, [])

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
      }),
      [s],
    )

    const renderForm = useCallback(
      ({ form, handleSubmit }) => {
        const errors = Utils.Form.getFormErrors<FormValues>(form, FormFields)

        return (
          <Column mt={5} alignCenter>
            <Field name={FormFields.Login}>
              {({ input: { value, onChange } }) => (
                <FieldContainer>
                  <AccessoryContainer>
                    <Icon glyph={smartphoneIcon} height={22} width={14} />
                  </AccessoryContainer>
                  <TextInput
                    autoCapitalize="none"
                    autoCorrect={false}
                    editable={!loading}
                    placeholder={s('form.label.login')}
                    value={value}
                    onChange={onChange}
                  />
                </FieldContainer>
              )}
            </Field>
            {!!errors[FormFields.Login] && (
              <Text color="statusNegative" fontSize={0} mt={3}>
                {errors[FormFields.Login]}
              </Text>
            )}

            <Field name={FormFields.PIN}>
              {({ input: { value, onChange } }) => (
                <FieldContainer mt={5}>
                  <AccessoryContainer>
                    <Icon glyph={lockFilledIcon} height={21} width={16} />
                  </AccessoryContainer>
                  <PinInput
                    editable={!loading}
                    password={pinHidden}
                    value={value}
                    restrictToNumbers
                    onTextChange={onChange}
                  />
                  <AccessoryContainer right>
                    <EyeButton
                      onPress={() => {
                        setPinHidden((prev) => !prev)
                      }}
                    >
                      <Icon glyph={eyeFilledIcon} height={22} width={16} />
                    </EyeButton>
                  </AccessoryContainer>
                </FieldContainer>
              )}
            </Field>
            {!!errors[FormFields.PIN] && (
              <Text color="statusNegative" fontSize={0} mt={3}>
                {errors[FormFields.PIN]}
              </Text>
            )}

            <Link
              style={{ width: 120, height: 66 }}
              title="Login"
              bold
              center
              onPress={handleSubmit}
            />
          </Column>
        )
      },
      [loading, pinHidden, s],
    )

    useImperativeHandle(
      ref,
      () => ({
        show: () => {
          sheetRef.current?.show()
        },
        hide: () => {
          sheetRef.current?.hide()
        },
      }),
      [],
    )

    return (
      <BottomSheet
        backdropOpacity={0}
        backgroundBorderRadius={20}
        ref={sheetRef}
        hideHeader
        onClose={onClose}
      >
        <Column pt={6} alignCenter>
          <Text fontSize={2}>Welcome</Text>
          <Form
            render={renderForm}
            validate={(values) => validate(values, constraints)}
            onSubmit={(values) => onFinish?.(values as FormValues)}
          />
          <Row px={6}>
            <Link style={{ height: 40 }} title="Forgot PIN" onPress={onForgotPIN} />
          </Row>
        </Column>
        {spacer}
      </BottomSheet>
    )
  },
)

WelcomeScreenSignInModal.defaultProps = {
  loading: false,
  onClose: undefined,
  onFinish: undefined,
  onForgotPIN: undefined,
}

export default WelcomeScreenSignInModal
