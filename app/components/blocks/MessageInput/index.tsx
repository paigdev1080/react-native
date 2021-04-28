import React, { useCallback, useEffect, useState } from 'react'
import { Keyboard } from 'react-native'

import delay from 'lodash/delay'

import { arrowForwardIcon } from 'assets/images'

import { CHAT_INPUT_MAX_HEIGHT, CHAT_INPUT_MIN_HEIGHT } from 'constants/values'

import Utils from 'utils'

import { GradientButton, Icon, Row } from 'components/ui'

import Composer from './Composer'

type Props = {
  maxHeight?: number
  minHeight?: number
  value?: string
  onSendMessage: (message: string) => void
}

function MessageInput({
  value: propValue = '',
  minHeight = CHAT_INPUT_MIN_HEIGHT,
  maxHeight = CHAT_INPUT_MAX_HEIGHT,
  onSendMessage,
}: Props) {
  const [inputHeight, setInputHeight] = useState(minHeight)
  const [value, setValue] = useState(propValue)

  useEffect(() => {
    setValue(propValue)
  }, [propValue])

  const handleComposerChangeValue = useCallback((nextValue) => {
    setValue(nextValue)
  }, [])

  const handleInputHeightChanged = useCallback(
    (height) => {
      const nextInputHeight = Math.max(minHeight, Math.min(maxHeight, height))
      setInputHeight(nextInputHeight)
    },
    [minHeight, maxHeight],
  )

  const handleSendPress = useCallback(() => {
    Keyboard.dismiss()
    onSendMessage(Utils.String.clean(value))
    delay(setValue, 50, '')
  }, [value, onSendMessage])

  return (
    <Row>
      <Composer
        inputHeight={inputHeight}
        value={value}
        onChangeValue={handleComposerChangeValue}
        onInputHeightChanged={handleInputHeightChanged}
      />

      <GradientButton
        icon={({ tintColor }) => <Icon glyph={arrowForwardIcon} size={13} tintColor={tintColor} />}
        ml={4}
        secondary
        small
        square
        onPress={handleSendPress}
      />
    </Row>
  )
}

export default MessageInput
