import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Platform } from 'react-native'
import { launchCamera, launchImageLibrary } from 'react-native-image-picker'
import { check, PERMISSIONS, request, RESULTS } from 'react-native-permissions'

import isFunction from 'lodash/isFunction'

import EventBus from 'services/eventBus'

import PermissionPopup from 'components/blocks/PermissionPopup'

let INSTANCES_COUNT = 0
const ACTION_HASH = {
  START: 'imagePickerCoordinator/start',
}
type PERMISSIONS_VALUES =
  | typeof PERMISSIONS.ANDROID[keyof typeof PERMISSIONS.ANDROID]
  | typeof PERMISSIONS.IOS[keyof typeof PERMISSIONS.IOS]
enum SOURCE_HASH {
  CAMERA = 'camera',
  IMAGE_LIBRARY = 'imageLibrary',
}
const PERMISSIONS_HASH: Record<SOURCE_HASH, PERMISSIONS_VALUES | undefined> = {
  [SOURCE_HASH.CAMERA]: Platform.select({
    android: PERMISSIONS.ANDROID.CAMERA,
    ios: PERMISSIONS.IOS.CAMERA,
  }),
  [SOURCE_HASH.IMAGE_LIBRARY]: Platform.select({
    android: PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE,
    ios: PERMISSIONS.IOS.PHOTO_LIBRARY,
  }),
}
const POPUP_HASH = {
  [SOURCE_HASH.CAMERA]: PermissionPopup.TYPE.CAMERA,
  [SOURCE_HASH.IMAGE_LIBRARY]: PermissionPopup.TYPE.IMAGE_LIBRARY,
}

type Ref = (result: boolean) => void

function ImagePickerCoordinator() {
  const callbackRef = useRef<Ref | null>(null)
  const [currentSource, setCurrentSource] = useState<string | undefined>(undefined)
  const [popupVisible, setPopupVisible] = useState(false)

  const finish = useCallback((result?: boolean) => {
    if (callbackRef && isFunction(callbackRef.current) && result) {
      callbackRef.current(result)
    }

    setCurrentSource(undefined)
    setPopupVisible(false)
  }, [])

  const launchSource = useCallback(
    (source) => {
      switch (source) {
        case SOURCE_HASH.CAMERA:
          launchCamera({ mediaType: 'photo' }, () => finish())
          break
        case SOURCE_HASH.IMAGE_LIBRARY:
          launchImageLibrary({ mediaType: 'photo' }, () => finish())
          break
        default:
          break
      }
    },
    [finish],
  )

  const start = useCallback(
    async (options) => {
      const source = options?.source
      if (!source || !PERMISSIONS_HASH[source]) {
        throw new Error('Invalid source')
      }

      setCurrentSource(source)
      callbackRef.current = options?.onFinish

      const result = await check(PERMISSIONS_HASH[source])
      switch (result) {
        case RESULTS.DENIED:
          setPopupVisible(true)
          break
        case RESULTS.GRANTED:
          launchSource(source)
          break
        default:
          finish()
          break
      }
    },
    [finish, launchSource],
  )

  const handlePopupClose = useCallback(
    async (confirmation) => {
      setPopupVisible(false)

      if (!confirmation && !currentSource) {
        finish()
        return
      }

      if (!currentSource) {
        return
      }

      const result = await request(PERMISSIONS_HASH[currentSource])
      switch (result) {
        case RESULTS.GRANTED:
          launchSource(currentSource)
          break
        default:
          finish()
          break
      }
    },
    [currentSource, finish, launchSource],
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
    EventBus.on(ACTION_HASH.START, start)

    return () => {
      EventBus.off(ACTION_HASH.START)
    }
  }, [start])

  return (
    currentSource && (
      <PermissionPopup
        type={POPUP_HASH[currentSource]}
        visible={popupVisible}
        onClose={handlePopupClose}
      />
    )
  )
}

ImagePickerCoordinator.SOURCE = SOURCE_HASH
ImagePickerCoordinator.start = (options) => EventBus.trigger(ACTION_HASH.START, options)

export default ImagePickerCoordinator
