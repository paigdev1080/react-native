import React, { useCallback, useEffect, useState } from 'react'

import delay from 'lodash/delay'

import { arrowForwardIcon, crossCircledIcon, microphoneSmallIcon } from 'assets/images'

import { CHAT_INPUT_MAX_HEIGHT, CHAT_INPUT_MIN_HEIGHT } from 'constants/values'

import { useScopedI18n } from 'services/i18n'

import Utils from 'utils'

import { AudioRecorderCoordinator } from 'coordinators'

import { GradientButton, Icon, Row, Text } from 'components/ui'

import Audio from './Audio'
import Composer from './Composer'
import { EditMessage } from './styles'

type Props = {
  editing: boolean
  maxHeight?: number
  minHeight?: number
  value?: string
  onCancelInput?: () => void
  onRecordingFinish?: (filepath: string, duration?: number) => void
  onSendMessage?: (message: string) => void
}

function MessageInput({
  value: propValue = '',
  minHeight = CHAT_INPUT_MIN_HEIGHT,
  maxHeight = CHAT_INPUT_MAX_HEIGHT,
  editing,
  onCancelInput,
  onRecordingFinish,
  onSendMessage,
}: Props) {
  const [inputHeight, setInputHeight] = useState(minHeight)
  const [value, setValue] = useState(propValue)
  const [recordingAudio, setRecordingAudio] = useState(false)
  const [recordingDuration, setRecordingDuration] = useState(0)
  const s = useScopedI18n('block.messageInput')

  const message = Utils.String.clean(value)

  useEffect(() => {
    setValue(propValue)
  }, [propValue])

  const renderButtonIcon = useCallback(
    ({ tintColor }) => {
      if (value || editing) {
        return <Icon glyph={arrowForwardIcon} size={14} tintColor={tintColor} />
      }

      return <Icon glyph={microphoneSmallIcon} height={18} tintColor={tintColor} width={14} />
    },
    [editing, value],
  )

  const handleInputHeightChanged = useCallback(
    (height) => {
      const nextInputHeight = Math.max(minHeight, Math.min(maxHeight, height))
      setInputHeight(nextInputHeight)
    },
    [minHeight, maxHeight],
  )

  const handleAction = useCallback(() => {
    // TODO: send voice message

    if (message) {
      onSendMessage?.(message)
      delay(setValue, 50, '')
    }
  }, [message, onSendMessage])

  const handleButtonPressIn = useCallback(() => {
    if (message || editing) return

    AudioRecorderCoordinator.start({
      onRecordingStart: () => {
        setRecordingAudio(true)
      },
      onProgress: (progress) => {
        setRecordingDuration(progress.duration)
      },
      onFinish: (filepath, duration) => {
        setRecordingAudio(false)
        onRecordingFinish?.(filepath, duration)
      },
    })
  }, [editing, message, onRecordingFinish])

  const handleButtonPressOut = useCallback(() => {
    if (message || editing || !recordingAudio) return

    AudioRecorderCoordinator.stop()
  }, [editing, message, recordingAudio])

  return (
    <>
      {editing && (
        <EditMessage mb={4} onPress={onCancelInput}>
          <Icon glyph={crossCircledIcon} mr={2} size={17} />
          <Text fontSize={0}>{s('phrase.editMessage')}</Text>
        </EditMessage>
      )}

      <Row>
        {recordingAudio ? (
          <Audio duration={recordingDuration} />
        ) : (
          <Composer
            inputHeight={inputHeight}
            value={value}
            onChangeValue={setValue}
            onInputHeightChanged={handleInputHeightChanged}
          />
        )}

        <GradientButton
          icon={renderButtonIcon}
          ml={4}
          secondary
          small
          square
          onPress={handleAction}
          onPressIn={handleButtonPressIn}
          onPressOut={handleButtonPressOut}
        />
      </Row>
    </>
  )
}

export default MessageInput
