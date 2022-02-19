import React, { ElementRef, useMemo, useRef } from 'react'
import { pick } from '@styled-system/props'
import { TouchableWithoutFeedback } from 'react-native-gesture-handler'

import { compact } from 'lodash'

import { cameraIcon, photoLibraryIcon, photoPlusIcon, trashIcon } from 'assets/images'

import { useScopedI18n } from 'services/i18n'

import Utils from 'utils'

import { ImagePickerCoordinator } from 'coordinators'

import { ActionSheet, Icon, Row, Text } from 'components/ui'

import { Container, ContainerProps } from './styles'

type File = App.File | null
type FileUri = App.File['uri'] | null

type Props = ContainerProps & {
  photo?: string
  previewPhoto?: FileUri
  disabled?: boolean
  size?: number
  onChange: (file: File | null, fileUri?: FileUri) => void
}

function CustomPhotoPicker({ disabled, photo, previewPhoto, onChange, ...restProps }: Props) {
  const actionSheetRef = useRef<ElementRef<typeof ActionSheet>>(null)
  const s = useScopedI18n('block.photoPicker')

  const hasPhoto = !!photo || !!previewPhoto

  const contentEl = useMemo(
    () => (
      <TouchableWithoutFeedback
        hitSlop={Utils.Presentational.getHitSlop(12)}
        onPress={() => {
          actionSheetRef.current?.show()
        }}
      >
        <Row alignCenter>
          <Icon glyph={photoPlusIcon} size={15} />
          <Text color="#0073F7" fontSize={0} ml={3} semiBold>
            Set new photo
          </Text>
        </Row>
      </TouchableWithoutFeedback>
    ),
    [],
  )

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
              ImagePickerCoordinator.start({
                source: ImagePickerCoordinator.Source.ImageLibrary,
                selectionLimit: 1,
                onFinish: ({ didCancel, assets }) => {
                  if (didCancel || !assets) return
                  onChange(Utils.Files.pickerResponseToFile(assets[0]), assets[0].uri)
                },
              })
            },
          },
          {
            label: s('action.take'),
            iconGlyph: cameraIcon,
            iconProps: { width: 19, height: 16 },
            onPress: () => {
              ImagePickerCoordinator.start({
                source: ImagePickerCoordinator.Source.Camera,
                mediaType: 'photo',
                selectionLimit: 1,
                onFinish: ({ didCancel, assets }) => {
                  if (didCancel || !assets) return
                  onChange(Utils.Files.pickerResponseToFile(assets[0]), assets[0].uri)
                },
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

CustomPhotoPicker.defaultProps = {
  disabled: undefined,
  photo: undefined,
  previewPhoto: undefined,
}

export default CustomPhotoPicker
