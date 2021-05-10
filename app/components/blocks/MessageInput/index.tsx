import React, { useCallback, useEffect, useState } from 'react'

import delay from 'lodash/delay'

import { arrowForwardIcon, crossCircledIcon } from 'assets/images'

import { CHAT_INPUT_MAX_HEIGHT, CHAT_INPUT_MIN_HEIGHT } from 'constants/values'

import { useScopedI18n } from 'services/i18n'

import Utils from 'utils'

import { GradientButton, Icon, Row, Text } from 'components/ui'

import Composer from './Composer'
import { EditMessage } from './styles'

type Props = {
  editing: boolean
  maxHeight?: number
  minHeight?: number
  value?: string
  onCancelInput: () => void
  onSendMessage: (message: string) => void
}

function MessageInput({
  value: propValue = '',
  minHeight = CHAT_INPUT_MIN_HEIGHT,
  maxHeight = CHAT_INPUT_MAX_HEIGHT,
  editing,
  onCancelInput,
  onSendMessage,
}: Props) {
  const [inputHeight, setInputHeight] = useState(minHeight)
  const [value, setValue] = useState(propValue)
  const s = useScopedI18n('block.messageInput')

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
    const message = Utils.String.clean(value)

    if (message) {
      onSendMessage(message)
      delay(setValue, 50, '')
    }
  }, [value, onSendMessage])

  return (
    <>
      {editing && (
        <EditMessage mb={4} onPress={onCancelInput}>
          <Icon glyph={crossCircledIcon} mr={2} size={17} />
          <Text fontSize={0}>{s('phrase.editMessage')}</Text>
        </EditMessage>
      )}

      <Row>
        <Composer
          inputHeight={inputHeight}
          value={value}
          onChangeValue={handleComposerChangeValue}
          onInputHeightChanged={handleInputHeightChanged}
        />

        <GradientButton
          icon={({ tintColor }) => (
            <Icon glyph={arrowForwardIcon} size={13} tintColor={tintColor} />
          )}
          ml={4}
          secondary
          small
          square
          onPress={handleSendPress}
        />
      </Row>
    </>
  )
}

export default MessageInput
