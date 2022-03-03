import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ImagePickerResponse } from 'react-native-image-picker'

import EventBus from 'services/eventBus'

import ImagePickerCoordinator, { Source } from 'coordinators/ImagePicker'

import { ActionSheet } from 'components/new/ui'

let INSTANCES_COUNT = 0

type StartOptions = {
  deleteOptionEnabled?: boolean
  onDelete?: () => void
  onFinish?: (response: ImagePickerResponse) => void
}

enum Action {
  Start = 'imageOptionsCoordinator/start',
}

enum Option {
  Library = 1,
  Camera,
  Delete,
}

// TODO: localize
function ImageOptionsCoordinator() {
  const deleteCallbackRef = useRef<StartOptions['onDelete']>(undefined)
  const finishCallbackRef = useRef<StartOptions['onFinish']>(undefined)
  const [actionSheetVisible, setActionSheetVisible] = useState(false)
  const [deleteOptionEnabled, setDeleteOptionEnabled] = useState(false)

  const options = useMemo(() => {
    const result = [
      {
        id: Option.Library,
        title: 'Choose from gallery',
      },
      {
        id: Option.Camera,
        title: 'Take a photo',
      },
    ]

    if (deleteOptionEnabled) {
      result.push({
        id: Option.Delete,
        title: 'Delete',
      })
    }

    return result
  }, [deleteOptionEnabled])

  const clear = useCallback(() => {
    deleteCallbackRef.current = undefined
    finishCallbackRef.current = undefined
    setDeleteOptionEnabled(false)
  }, [])

  const start = useCallback((startOptions: StartOptions | undefined) => {
    deleteCallbackRef.current = startOptions?.onDelete
    finishCallbackRef.current = startOptions?.onFinish
    setDeleteOptionEnabled(!!startOptions?.deleteOptionEnabled)
    setActionSheetVisible(true)
  }, [])

  const handleActionSheetClose = useCallback(
    (option) => {
      setActionSheetVisible(false)
      if (option === Option.Delete) {
        deleteCallbackRef.current?.()
        clear()
      }
    },
    [clear],
  )

  const handleActionSheetSelect = useCallback(
    (option) => {
      setActionSheetVisible(false)

      let source: Source | undefined
      switch (option) {
        case Option.Library:
          source = Source.ImageLibrary
          break
        case Option.Camera:
          source = Source.Camera
          break
        default:
          break
      }
      if (!source) return

      ImagePickerCoordinator.start({
        source,
        selectionLimit: 1,
        mediaType: 'photo',
        onFinish: (result) => {
          finishCallbackRef.current?.(result)
          clear()
        },
      })
    },
    [clear],
  )

  useEffect(() => {
    if (INSTANCES_COUNT > 0) {
      throw new Error('Only one instance of ImageOptionsCoordinator may be mounted')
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

  return (
    <ActionSheet
      options={options}
      visible={actionSheetVisible}
      onClose={handleActionSheetClose}
      onSelect={handleActionSheetSelect}
    />
  )
}

ImageOptionsCoordinator.start = (options?: StartOptions) => EventBus.trigger(Action.Start, options)

export default ImageOptionsCoordinator
