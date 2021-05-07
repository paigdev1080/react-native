import React, { useCallback, useState } from 'react'
import { StackScreenProps } from '@react-navigation/stack'

import { lockImage } from 'assets/images'

import { useUserInfo } from 'services/store/userInfo'

import { Column, Image, Text } from 'components/ui'

import { PinInput, PinInputContainer } from './styles'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onSuccess?: () => void
}

// TODO: localize
function ConfirmPINScreen({ onSuccess }: Props) {
  const [pin, setPIN] = useState(undefined)

  const handleFulfill = useCallback((result) => {}, [pin])
  useUserInfo()

  return (
    <Column pt={10} alignCenter>
      <Image height={139} source={lockImage} width={147} />
      <Text fontSize={2} mt={8} bold>
        Enter PIN
      </Text>
      <PinInputContainer mt={5}>
        <PinInput value={pin} onFulfill={handleFulfill} onTextChange={setPIN} />
      </PinInputContainer>
    </Column>
  )
}

ConfirmPINScreen.defaultProps = {
  onSuccess: undefined,
}

export default ConfirmPINScreen
