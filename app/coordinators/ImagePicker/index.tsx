import React, { useCallback, useEffect, useRef, useState } from 'react'
import {
  ImagePickerResponse,
  launchCamera,
  launchImageLibrary,
  MediaType,
} from 'react-native-image-picker'
import { check, request, RESULTS } from 'react-native-permissions'

import isFunction from 'lodash/isFunction'

import EventBus from 'services/eventBus'

import PermissionPopup from 'components/blocks/PermissionPopup'

import { Action, OnFinishCallbackRef, PLATFORM_PERMISSIONS, POPUP, Source } from './constants'

let INSTANCES_COUNT = 0

type ImagePickerOptions = {
  source: Source
  onFinish?: (response: ImagePickerResponse) => void
  mediaType?: MediaType
  selectionLimit?: number
}

function ImagePickerCoordinator() {
  const callbackRef = useRef<OnFinishCallbackRef | undefined>(undefined)
  const [currentSource, setCurrentSource] = useState<{
    source: Source
    mediaType?: MediaType
    selectionLimit?: number
  } | null>(null)
  const [popupVisible, setPopupVisible] = useState(false)

  const finish = useCallback((result?) => {
    if (isFunction(callbackRef.current) && result) {
      callbackRef.current(result)
    }

    setCurrentSource(null)
    setPopupVisible(false)
  }, [])

  const launchSource = useCallback(
    ({ source, mediaType = 'photo', selectionLimit = 1 }) => {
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

  const start = useCallback(
    async (options) => {
      const source = options?.source

      if (!source || !PLATFORM_PERMISSIONS[source]) {
        throw new Error('Invalid source')
      }

      setCurrentSource({
        source,
        mediaType: options?.mediaType,
        selectionLimit: options?.selectionLimit,
      })
      callbackRef.current = options?.onFinish

      const result = await check(PLATFORM_PERMISSIONS[source])
      switch (result) {
        case RESULTS.DENIED:
          setPopupVisible(true)
          break
        case RESULTS.GRANTED:
          launchSource({
            source,
            mediaType: options?.mediaType,
            selectionLimit: options?.selectionLimit,
          })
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

      if (currentSource) {
        if (!confirmation || !currentSource.source) {
          finish()
          return
        }

        const permission = PLATFORM_PERMISSIONS[currentSource.source]
        if (!currentSource.source || !permission) {
          return
        }

        const result = await request(permission)
        switch (result) {
          case RESULTS.GRANTED:
            launchSource(currentSource)
            break
          default:
            finish()
            break
        }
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
    EventBus.on(Action.Start, start)

    return () => {
      EventBus.off(Action.Start)
    }
  }, [start])

  return currentSource && currentSource.source ? (
    <PermissionPopup
      type={POPUP[currentSource.source]}
      visible={popupVisible}
      onClose={handlePopupClose}
    />
  ) : null
}

ImagePickerCoordinator.Source = Source
ImagePickerCoordinator.start = (options?: ImagePickerOptions) =>
  EventBus.trigger(Action.Start, options)

export default ImagePickerCoordinator
