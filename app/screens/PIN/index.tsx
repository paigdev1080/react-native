import React, { forwardRef, useImperativeHandle, useState } from 'react'
import { StackScreenProps } from '@react-navigation/stack'

import { lockImage } from 'assets/images'

import { Column, Image, Text } from 'components/ui'

import { ActivityIndicator, PinInput, PinInputContainer } from './styles'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  info?: string
  title?: string
  onFinish?: (pin: string) => void
}

type Ref = {
  reset: () => void
  setAutoFocus: (autoFocus: boolean) => void
  setLoading: (loading: boolean) => void
}

// TODO: localize
const PINScreen = forwardRef<Ref, Props>(({ info, title, onFinish }: Props, ref) => {
  const [loading, setLoading] = useState(false)
  const [autoFocus, setAutoFocus] = useState(true)
  const [pin, setPIN] = useState(undefined)

  useImperativeHandle(
    ref,
    () => ({
      reset: () => {
        setPIN(undefined)
      },
      setAutoFocus,
      setLoading,
    }),
    [],
  )

  return (
    <Column pt={10} alignCenter>
      <Image height={139} source={lockImage} width={147} />
      <Text fontSize={2} mt={8} semiBold>
        {title || 'Enter PIN'}
      </Text>
      {!!info && (
        <Text color="textDescription" mt={5} width={300} alignCenter>
          {info}
        </Text>
      )}
      <PinInputContainer mt={5}>
        {loading ? (
          <ActivityIndicator />
        ) : (
          <PinInput autoFocus={autoFocus} value={pin} onFulfill={onFinish} onTextChange={setPIN} />
        )}
      </PinInputContainer>
    </Column>
  )
})

PINScreen.defaultProps = {
  info: undefined,
  title: undefined,
  onFinish: undefined,
}

export default PINScreen
