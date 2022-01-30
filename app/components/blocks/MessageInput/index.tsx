import React, {
  ElementRef,
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react'
import { Platform } from 'react-native'

import delay from 'lodash/delay'

import {
  arrowForwardIcon,
  chevronDownIcon,
  chevronUpIcon,
  crossCircledIcon,
  microphoneSmallIcon,
} from 'assets/images'

import { CHAT_INPUT_MAX_HEIGHT } from 'constants/values'

import { useScopedI18n } from 'services/i18n'

import Utils from 'utils'

import { AudioRecorderCoordinator } from 'coordinators'

import { GradientButton, Icon, Row, Text } from 'components/ui'

import Audio from './Audio'
import Composer from './Composer'
import { ChevronDownIcon, ChevronUpIcon, EditMessage } from './styles'

type Props = {
  editing: boolean
  value?: string
  onCancelInput?: () => void
  onRecordingFinish?: (filepath: string, duration?: number) => void
  onSendMessage?: (message: string) => void
  onStickersPress?: () => void
  onTextInputFocus?: () => void
  onStickersPresentedWideOpenedChanged?: (value: any) => void
  stickersPresented?: boolean
  stickersPresentedWideOpened?: boolean
}

type Ref = {
  blurTextInput?: () => void
  focusTextInput?: () => void
}

const AUDIO_RECORDING_CANCEL_THRESHOLD = Platform.select({
  android: 40,
  default: 70,
})

const MessageInput = forwardRef<Ref, Props>(
  (
    {
      value: propValue = '',
      editing,
      onCancelInput,
      onRecordingFinish,
      onSendMessage,
      onStickersPress,
      onTextInputFocus,
      onStickersPresentedWideOpenedChanged,
      stickersPresented,
      stickersPresentedWideOpened,
    }: Props,
    ref,
  ) => {
    const composerRef = useRef<ElementRef<typeof Composer>>(null)
    const recordingCancellingRef = useRef(false)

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
        if (stickersPresented && stickersPresentedWideOpened === false) {
          return <ChevronUpIcon height={18} width={14} third />
        }
        if (stickersPresented && stickersPresentedWideOpened === true) {
          return <ChevronDownIcon height={18} width={14} third />
        }

        return (
          <Icon glyph={microphoneSmallIcon} height={18} tintColor={tintColor} width={14} third />
        )
      },
      [editing, value, stickersPresented, stickersPresentedWideOpened],
    )

    const handleAction = useCallback(() => {
      if (!message) return

      onSendMessage?.(message)
      delay(setValue, 50, '')
    }, [message, onSendMessage])

    const handleButtonPressIn = useCallback(() => {
      if (stickersPresented) {
        onStickersPresentedWideOpenedChanged?.(!stickersPresentedWideOpened)
        return
      }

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
    }, [
      editing,
      message,
      onRecordingFinish,
      onStickersPresentedWideOpenedChanged,
      stickersPresented,
      stickersPresentedWideOpened,
    ])

    const handleButtonPressOut = useCallback(() => {
      if (message || editing || !recordingAudio) return

      AudioRecorderCoordinator.stop()
    }, [editing, message, recordingAudio])

    const handleButtonTouchMove = useCallback(({ x }) => {
      const cancelling = Math.abs(x) >= Math.abs(AUDIO_RECORDING_CANCEL_THRESHOLD)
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
              maxHeight={CHAT_INPUT_MAX_HEIGHT}
              ref={composerRef}
              value={value}
              onChangeValue={setValue}
              onFocus={onTextInputFocus}
              onStickersPress={onStickersPress}
            />
          )}

          {!stickersPresented && (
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
          )}
          {stickersPresented && (
            <GradientButton
              icon={renderButtonIcon}
              ml={4}
              small
              square
              third
              onPress={handleAction}
              onPressIn={handleButtonPressIn}
              onPressOut={handleButtonPressOut}
              onTouchMove={handleButtonTouchMove}
            />
          )}
        </Row>
      </>
    )
  },
)

export default MessageInput
