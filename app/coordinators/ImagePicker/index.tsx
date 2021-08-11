import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Alert } from 'react-native'
import {
  ImagePickerResponse,
  launchCamera,
  launchImageLibrary,
  MediaType,
} from 'react-native-image-picker'
import { check, openSettings, request, RESULTS } from 'react-native-permissions'

import isFunction from 'lodash/isFunction'

import EventBus from 'services/eventBus'
import { useScopedI18n } from 'services/i18n'

import PermissionPopup from 'components/blocks/PermissionPopup'

import { Action, OnFinishCallbackRef, PLATFORM_PERMISSIONS, POPUP, Source } from './constants'

let INSTANCES_COUNT = 0

type ImagePickerOptions = {
  source: Source
  onFinish?: (response: ImagePickerResponse) => void
  mediaType?: MediaType
  selectionLimit?: number
}

type LaunchOptions = {
  source: Source
  mediaType?: MediaType
  selectionLimit?: number
}

function ImagePickerCoordinator() {
  const callbackRef = useRef<OnFinishCallbackRef | undefined>(undefined)
  const [launchOptions, setLaunchOptions] = useState<LaunchOptions | undefined>(undefined)
  const [popupVisible, setPopupVisible] = useState(false)

  const s = useScopedI18n('coordinator.imagePicker')

  const finish = useCallback((result?: ImagePickerResponse) => {
    if (isFunction(callbackRef.current) && result) {
      callbackRef.current(result)
    }

    setLaunchOptions(undefined)
    setPopupVisible(false)
  }, [])

  const launchSource = useCallback(
    ({ source, mediaType = 'photo', selectionLimit = 1 }: LaunchOptions) => {
      switch (source) {
        case Source.Camera:
          launchCamera({ mediaType }, finish)
          break
        case Source.ImageLibrary:
          launchImageLibrary({ mediaType, selectionLimit }, finish)
          break
        default:
          break
      }
    },
    [finish],
  )

  const presentBlockedAlert = useCallback(() => {
    Alert.alert(s('blockedAlert.title'), s('blockedAlert.message'), [
      {
        text: s('blockedAlert.button.openSettings'),
        onPress: async () => {
          finish()
          await openSettings()
        },
      },
      {
        text: s('blockedAlert.button.ok'),
        style: 'cancel',
        onPress: () => {
          finish()
        },
      },
    ])
  }, [finish, s])

  const start = useCallback(
    async (options) => {
      const source = options?.source

      if (!source || !PLATFORM_PERMISSIONS[source]) {
        throw new Error('Invalid source')
      }

      const newLaunchOptions = {
        source,
        mediaType: options?.mediaType,
        selectionLimit: options?.selectionLimit,
      }
      setLaunchOptions(newLaunchOptions)
      callbackRef.current = options?.onFinish

      const result = await check(PLATFORM_PERMISSIONS[source])
      switch (result) {
        case RESULTS.DENIED:
          setPopupVisible(true)
          break
        case RESULTS.LIMITED:
        case RESULTS.GRANTED:
          launchSource(newLaunchOptions)
          break
        case RESULTS.BLOCKED:
          presentBlockedAlert()
          break
        default:
          finish()
          break
      }
    },
    [finish, launchSource, presentBlockedAlert],
  )

  const handlePopupClose = useCallback(
    async (confirmation) => {
      setPopupVisible(false)

      if (!launchOptions) return
      if (!confirmation || !launchOptions.source) {
        finish()
        return
      }

      const permission = PLATFORM_PERMISSIONS[launchOptions.source]
      if (!launchOptions.source || !permission) {
        return
      }

      const result = await request(permission)
      switch (result) {
        case RESULTS.LIMITED:
        case RESULTS.GRANTED:
          launchSource(launchOptions)
          break
        default:
          finish()
          break
      }
    },
    [launchOptions, finish, launchSource],
  )

  useEffect(() => {
    if (INSTANCES_COUNT > 0) {
      throw new Error('Only one instance of ImagePickerCoordinator may be mounted')
    }

    INSTANCES_COUNT += 1

    return () => {
      INSTANCES_COUNT -= 1
    }
  }, [])

  useEffect(() => {
    EventBus.on(Action.Start, start)

    return () => {
      EventBus.off(Action.Start)
    }
  }, [start])

  return launchOptions?.source ? (
    <PermissionPopup
      type={POPUP[launchOptions.source]}
      visible={popupVisible}
      onClose={handlePopupClose}
    />
  ) : null
}

ImagePickerCoordinator.Source = Source
ImagePickerCoordinator.start = (options?: ImagePickerOptions) =>
  EventBus.trigger(Action.Start, options)

export default ImagePickerCoordinator
export { MediaType, Source }
