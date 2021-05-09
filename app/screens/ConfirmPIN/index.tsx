import React, { forwardRef, useCallback, useImperativeHandle, useState } from 'react'
import { StackScreenProps } from '@react-navigation/stack'

import { lockImage } from 'assets/images'

import { useUserInfo } from 'services/store/userInfo'
import { showError } from 'services/toast'

import { Column, Image, Text } from 'components/ui'

import { ActivityIndicator, PinInput, PinInputContainer } from './styles'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onSuccess?: () => void
}

type Ref = {
  setLoading: (loading: boolean) => void
}

// TODO: localize
const ConfirmPINScreen = forwardRef<Ref, Props>(({ onSuccess }: Props, ref) => {
  const [loading, setLoading] = useState(false)
  const [autoFocus, setAutoFocus] = useState(true)
  const [pin, setPIN] = useState(undefined)
  const { checkPIN } = useUserInfo()

  const handleFulfill = useCallback(
    async (result) => {
      setLoading(true)
      const correct = await checkPIN(result)

      setLoading(false)
      if (correct) {
        setAutoFocus(false)
        onSuccess?.()
      } else {
        setPIN(undefined)
        showError({ title: 'Oops', message: 'Incorrect PIN' })
      }
    },
    [checkPIN, onSuccess],
  )

  useImperativeHandle(
    ref,
    () => ({
      setLoading,
    }),
    [],
  )

  return (
    <Column pt={10} alignCenter>
      <Image height={139} source={lockImage} width={147} />
      <Text fontSize={2} mt={8} bold>
        Enter PIN
      </Text>
      <PinInputContainer mt={5}>
        {loading ? (
          <ActivityIndicator />
        ) : (
          <PinInput
            autoFocus={autoFocus}
            value={pin}
            onFulfill={handleFulfill}
            onTextChange={setPIN}
          />
        )}
      </PinInputContainer>
    </Column>
  )
})

ConfirmPINScreen.defaultProps = {
  onSuccess: undefined,
}

export default ConfirmPINScreen
