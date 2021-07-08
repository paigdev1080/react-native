import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Platform } from 'react-native'
import AudioRecorderPlayer from 'react-native-audio-recorder-player'
import { check, Permission, PERMISSIONS, request, RESULTS } from 'react-native-permissions'

import { OUTPUT_PATH, RECORDING_CONFIG, RECORDING_SAMPLE_SECONDS } from 'constants/audio'

import EventBus from 'services/eventBus'

import PermissionPopup from 'components/blocks/PermissionPopup'

let INSTANCES_COUNT = 0
enum Actions {
  Start = 'audioRecorderCoordinator/start',
  Stop = 'audioRecorderCoordinator/stop',
}

type RecordingProgress = {
  duration: number
  level?: number
}

type StartOptions = {
  onFinish?: (filepath: string, duration?: number) => void
  onProgress?: (progress: RecordingProgress) => void
  onRecordingStart?: () => void
}

const PERMISSION: Permission = Platform.select({
  android: PERMISSIONS.ANDROID.RECORD_AUDIO,
  ios: PERMISSIONS.IOS.MICROPHONE,
  default: PERMISSIONS.ANDROID.RECORD_AUDIO,
})

function AudioRecorderCoordinator() {
  const recorderRef = useRef(new AudioRecorderPlayer())
  const durationRef = useRef(0)

  const onFinishCallbackRef = useRef<StartOptions['onFinish']>(undefined)
  const onProgressCallbackRef = useRef<StartOptions['onProgress']>(undefined)
  const onRecordingStartCallbackRef = useRef<StartOptions['onRecordingStart']>(undefined)
  const [permissionPopupVisible, setPermissionPopupVisible] = useState(false)

  const finish = useCallback(() => {
    durationRef.current = 0

    onFinishCallbackRef.current = undefined
    onProgressCallbackRef.current = undefined
    onProgressCallbackRef.current = undefined

    setPermissionPopupVisible(false)
  }, [])

  const startRecording = useCallback(async () => {
    await recorderRef.current?.setSubscriptionDuration(RECORDING_SAMPLE_SECONDS)
    await recorderRef.current.startRecorder(OUTPUT_PATH, RECORDING_CONFIG, true)
    recorderRef.current.addRecordBackListener((event) => {
      durationRef.current = event.currentPosition
      onProgressCallbackRef.current?.({
        level: event.currentMetering,
        duration: event.currentPosition,
      })
    })

    onRecordingStartCallbackRef.current?.()
  }, [])

  const stopRecording = useCallback(async () => {
    const result = await recorderRef.current.stopRecorder()
    recorderRef.current.removeRecordBackListener()

    onFinishCallbackRef.current?.(result, durationRef.current)
    finish()
  }, [finish])

  const start = useCallback(
    async (options?: StartOptions) => {
      onFinishCallbackRef.current = options?.onFinish
      onProgressCallbackRef.current = options?.onProgress
      onRecordingStartCallbackRef.current = options?.onRecordingStart

      // TODO: implement permission coordinator
      const result = await check(PERMISSION)
      switch (result) {
        case RESULTS.DENIED:
          setPermissionPopupVisible(true)
          break
        case RESULTS.GRANTED:
          startRecording()
          break
        default:
          finish()
          break
      }
    },
    [finish, startRecording],
  )

  const handlePermissionPopupClose = useCallback(
    async (confirmation) => {
      setPermissionPopupVisible(false)

      if (!confirmation) {
        finish()
        return
      }

      await request(PERMISSION)
      // NOTE: we don't really care about request result
      // we just finish to avoid recording start when UI is blocked by popups/alerts
      finish()
      // --
    },
    [finish],
  )

  useEffect(() => {
    if (INSTANCES_COUNT > 0) {
      throw new Error('Only one instance of AudioRecorderCoordinator may be mounted')
    }

    INSTANCES_COUNT += 1

    return () => {
      INSTANCES_COUNT -= 1
    }
  }, [])

  useEffect(() => {
    EventBus.on(Actions.Start, start)
    EventBus.on(Actions.Stop, stopRecording)

    return () => {
      EventBus.off(Actions.Start)
      EventBus.off(Actions.Stop)
    }
  }, [start, stopRecording])

  return (
    <PermissionPopup
      type={PermissionPopup.Type.Microphone}
      visible={permissionPopupVisible}
      onClose={handlePermissionPopupClose}
    />
  )
}

AudioRecorderCoordinator.start = (options?: StartOptions) =>
  EventBus.trigger(Actions.Start, options)
AudioRecorderCoordinator.stop = () => EventBus.trigger(Actions.Stop)

export default AudioRecorderCoordinator
