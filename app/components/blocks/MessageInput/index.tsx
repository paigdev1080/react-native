import React, {
  ElementRef,
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react'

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
  onStickersPress?: () => void
  onTextInputFocus?: () => void
}

type Ref = {
  blurTextInput?: () => void
  focusTextInput?: () => void
}

const AUDIO_RECORDING_CANCEL_THRESHOLD = -90

const MessageInput = forwardRef<Ref, Props>(
  (
    {
      value: propValue = '',
      minHeight = CHAT_INPUT_MIN_HEIGHT,
      maxHeight = CHAT_INPUT_MAX_HEIGHT,
      editing,
      onCancelInput,
      onRecordingFinish,
      onSendMessage,
      onStickersPress,
      onTextInputFocus,
    }: Props,
    ref,
  ) => {
    const composerRef = useRef<ElementRef<typeof Composer>>(null)
    const recordingCancellingRef = useRef(false)

    const [inputHeight, setInputHeight] = useState(minHeight)
    const [value, setValue] = useState(propValue)
    const [recordingAudio, setRecordingAudio] = useState(false)
    const [recordingDuration, setRecordingDuration] = useState(0)
    const [recordingCancelling, setRecordingCancelling] = useState(false)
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
      if (!message) return

      onSendMessage?.(message)
      delay(setValue, 50, '')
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
          if (!recordingCancellingRef.current) {
            onRecordingFinish?.(filepath, duration)
          }

          recordingCancellingRef.current = false
          setRecordingAudio(false)
          setRecordingCancelling(false)
        },
      })
    }, [editing, message, recordingCancelling, onRecordingFinish])

    const handleButtonPressOut = useCallback(() => {
      if (message || editing || !recordingAudio) return

      AudioRecorderCoordinator.stop()
    }, [editing, message, recordingAudio])

    const handleButtonTouchMove = useCallback(({ x }) => {
      const cancelling = x < AUDIO_RECORDING_CANCEL_THRESHOLD
      recordingCancellingRef.current = cancelling
      setRecordingCancelling(cancelling)
    }, [])

    useImperativeHandle(
      ref,
      () => ({
        blurTextInput: composerRef.current?.blur,
        focusTextInput: composerRef.current?.focus,
      }),
      [],
    )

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
            <Audio cancelling={recordingCancelling} duration={recordingDuration} />
          ) : (
            <Composer
              inputHeight={inputHeight}
              ref={composerRef}
              value={value}
              onChangeValue={setValue}
              onFocus={onTextInputFocus}
              onInputHeightChanged={handleInputHeightChanged}
              onStickersPress={onStickersPress}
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
            onTouchMove={handleButtonTouchMove}
          />
        </Row>
      </>
    )
  },
)

export default MessageInput
