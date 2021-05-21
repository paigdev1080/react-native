import React, { useCallback, useMemo } from 'react'
import { Field, Form } from 'react-final-form'
import Modal from 'react-native-modal'

import { useScopedI18n } from 'services/i18n'
import { useSafeAreaInsets } from 'services/safeArea'

import { Column, Row, Text, TextInput } from 'components/ui'

import { ActivityIndicator, Button, BUTTON_HEIGHT, Content, Header } from './styles'

enum FormFields {
  StatusMessage = 'statusMessage',
}

type FormValues = {
  [FormFields.StatusMessage]: string
}

type Props = {
  loading?: boolean
  status?: string
  visible?: boolean
  onHide?: () => void
  onSubmit?: (values: FormValues) => void
}

function EditProfileScreenStatusForm({ loading, status, visible, onHide, onSubmit }: Props) {
  const s = useScopedI18n('screen.editProfile')
  const insets = useSafeAreaInsets()

  const initialValues = useMemo(() => ({ [FormFields.StatusMessage]: status }), [status])

  const renderForm = useCallback(
    ({ handleSubmit }) => (
      <Column pb={6}>
        <Field name={FormFields.StatusMessage}>
          {({ input: { value, onChange } }) => (
            <TextInput
              disabled={loading}
              label={s('sheet.editStatusMessage.form.label.statusMessage')}
              value={value}
              onChange={onChange}
            />
          )}
        </Field>

        <Row height={BUTTON_HEIGHT} mt={6} justifyCenter>
          {loading ? (
            <ActivityIndicator />
          ) : (
            <>
              <Button secondary onPress={onHide}>
                <Text color="genericControlSecondary">
                  {s('sheet.editStatusMessage.button.cancel')}
                </Text>
              </Button>
              <Button ml={4} onPress={handleSubmit}>
                <Text color="textContrast">{s('sheet.editStatusMessage.button.update')}</Text>
              </Button>
            </>
          )}
        </Row>
      </Column>
    ),
    [loading, s, onHide],
  )

  const handleFormSubmit = useCallback(
    (values: FormValues) => {
      onSubmit?.(values)
    },
    [onSubmit],
  )

  return (
    <Modal
      backdropOpacity={0.5}
      isVisible={visible}
      style={{ justifyContent: 'flex-end', margin: 0 }}
      swipeDirection="down"
      avoidKeyboard
      onBackdropPress={onHide}
      onSwipeComplete={onHide}
    >
      <Header />
      <Content pb={insets?.bottom}>
        <Form initialValues={initialValues} render={renderForm} onSubmit={handleFormSubmit} />
      </Content>
    </Modal>
  )
}

EditProfileScreenStatusForm.defaultProps = {
  loading: false,
  status: undefined,
  visible: false,
  onHide: undefined,
  onSubmit: undefined,
}

export default EditProfileScreenStatusForm
