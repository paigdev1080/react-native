import React, { useCallback, useState } from 'react'
import { useMutation } from '@apollo/client'
import { StackScreenProps } from '@react-navigation/stack'

import isEmpty from 'lodash/isEmpty'
import trim from 'lodash/trim'

import forgotPinMutation from 'graphql/mutations/forgotPin.graphql'

import t from 'services/i18n'
import { showError } from 'services/toast'

import Utils from 'utils'

import { useExtraScrollHeight } from 'hooks'

import { KeyboardAwareScrollView, Text } from 'components/ui'

import Form from './Form'
import { MemoInput } from './styles'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onFinish?: () => void
}

function clearMemoText(text: string) {
  return trim(text).replace(/\n/g, ' ').replace(/[\s]+/g, ' ')
}

// TODO: localize
function MemoRestoreScreen({ onFinish }: Props) {
  const [loading, setLoading] = useState(false)
  const [memo, setMemo] = useState<string | undefined>(undefined)
  const [forgotPin] = useMutation(forgotPinMutation)
  const { extraScrollHeight, onLayout } = useExtraScrollHeight()

  const handleFinish = useCallback(
    async (values) => {
      try {
        setLoading(true)
        await forgotPin({
          variables: {
            login: values.login,
            pin: values.pin,
            memo: clearMemoText(memo ?? ''),
          },
        })
        onFinish?.()
      } catch (error: any) {
        setLoading(false)
        showError({
          title: t('common.toastMessage.error.title'),
          message: Utils.Error.formatMessage(error.message),
        })
      }
    },
    [forgotPin, memo, onFinish],
  )

  return (
    <KeyboardAwareScrollView
      contentContainerStyle={{ flex: 1 }}
      extraScrollHeight={extraScrollHeight}
      p={5}
      onLayout={onLayout}
    >
      <Text color="textDescription">Please enter your mnemonic phrase</Text>
      <MemoInput mt={3} value={memo} blurOnSubmit onChangeText={setMemo} />
      <Form loading={loading} mt={6} submitDisabled={isEmpty(memo)} onFinish={handleFinish} />
    </KeyboardAwareScrollView>
  )
}

MemoRestoreScreen.defaultProps = {
  onFinish: undefined,
}

export default MemoRestoreScreen
