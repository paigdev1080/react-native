import React, { ElementRef, useCallback, useMemo, useRef } from 'react'
import { pick } from '@styled-system/props'
import { TouchableWithoutFeedback } from 'react-native-gesture-handler'
import { launchCamera, launchImageLibrary } from 'react-native-image-picker'

import { compact } from 'lodash'

import { cameraIcon, photoLibraryIcon, trashIcon } from 'assets/images'

import { useApp } from 'services/app'
import { useScopedI18n } from 'services/i18n'

import Utils from 'utils'

import { ActionSheet, Column } from 'components/ui'

import Button from './Button'
import { Container, ContainerProps, FallbackIcon, Photo } from './styles'

type File = App.File | null
type FileUri = App.File['uri'] | null

type Props = ContainerProps & {
  photo?: string
  previewPhoto?: FileUri
  disabled?: boolean
  size?: number
  onChange: (file: File | null, fileUri?: FileUri) => void
}

function PhotoPicker({ disabled, photo, previewPhoto, size = 120, onChange, ...restProps }: Props) {
  const actionSheetRef = useRef<ElementRef<typeof ActionSheet>>(null)
  const { darkMode } = useApp()
  const s = useScopedI18n('block.photoPicker')
  const small = size < 70

  const hasPhoto = !!photo || !!previewPhoto

  const handleUploadPress = useCallback(() => {
    actionSheetRef.current?.show()
  }, [])

  const contentEl = useMemo(() => {
    if (previewPhoto) {
      return (
        <TouchableWithoutFeedback onPress={handleUploadPress}>
          <Column alignCenter>
            <Photo image={previewPhoto} size={size} />
            <Button small={small} title={s('button.changePhoto')} onPress={handleUploadPress} />
          </Column>
        </TouchableWithoutFeedback>
      )
    }

    if (photo) {
      return (
        <TouchableWithoutFeedback onPress={handleUploadPress}>
          <Column alignCenter>
            <Photo image={photo} size={size} />
            <Button small={small} title={s('button.changePhoto')} onPress={handleUploadPress} />
          </Column>
        </TouchableWithoutFeedback>
      )
    }

    return (
      <TouchableWithoutFeedback onPress={handleUploadPress}>
        <Column alignCenter>
          <FallbackIcon darkMode={darkMode} size={size} />
          <Button small={small} title={s('button.uploadPhoto')} onPress={handleUploadPress} />
        </Column>
      </TouchableWithoutFeedback>
    )
  }, [previewPhoto, photo, handleUploadPress, darkMode, size, small, s])

  return (
    <Container {...pick(restProps)} disabled={disabled}>
      {contentEl}

      <ActionSheet
        options={compact([
          {
            label: s('action.upload'),
            iconGlyph: photoLibraryIcon,
            iconProps: { size: 14 },
            onPress: () => {
              launchImageLibrary({ mediaType: 'photo' }, ({ didCancel, assets }) => {
                if (!didCancel) {
                  onChange(Utils.Files.pickerResponseToFile(assets[0]), assets[0].uri)
                }
              })
            },
          },
          {
            label: s('action.take'),
            iconGlyph: cameraIcon,
            iconProps: { width: 19, height: 16 },
            onPress: () => {
              launchCamera({ mediaType: 'photo' }, ({ didCancel, assets }) => {
                // TODO: test camera on real device
                if (!didCancel && assets) {
                  onChange(Utils.Files.pickerResponseToFile(assets[0]), assets[0].uri)
                }
              })
            },
          },
          hasPhoto && {
            label: s('action.delete'),
            style: 'destructive',
            iconGlyph: trashIcon,
            iconProps: { width: 17, height: 18 },
            onPress: () => {
              onChange(null, null)
            },
          },
        ])}
        ref={actionSheetRef}
        title={hasPhoto ? s('phrase.changePhoto') : s('phrase.uploadPhoto')}
      />
    </Container>
  )
}

PhotoPicker.defaultProps = {
  disabled: undefined,
  photo: undefined,
  previewPhoto: undefined,
}

export default PhotoPicker
