import React, { ElementRef, forwardRef } from 'react'

import compact from 'lodash/compact'

import { cameraIcon, photoLibraryIcon, trashIcon } from 'assets/images'

import t from 'services/i18n'

import Utils from 'utils'

import { ImagePickerCoordinator } from 'coordinators'

import { ActionSheet } from 'components/ui'

type Ref = ElementRef<typeof ActionSheet>

type Props = {
  onBackgroundChange?: (file: App.File | null, uri: string | null) => void
  availableBackground: boolean
}

const UserGroupProfileActions = forwardRef<Ref, Props>(
  ({ onBackgroundChange, availableBackground }, ref) => (
    <ActionSheet
      options={compact([
        {
          label: t('header.userGroupProfile.photoPicker.action.upload'),
          iconGlyph: photoLibraryIcon,
          iconProps: { size: 14 },
          onPress: () => {
            ImagePickerCoordinator.start({
              source: ImagePickerCoordinator.Source.ImageLibrary,
              onFinish: async ({ didCancel, assets }) => {
                if (!didCancel && onBackgroundChange && assets[0].uri) {
                  await onBackgroundChange(
                    Utils.Files.pickerResponseToFile(assets[0]),
                    assets[0].uri,
                  )
                }
              },
            })
          },
        },
        {
          label: t('header.userGroupProfile.photoPicker.action.take'),
          iconGlyph: cameraIcon,
          iconProps: { width: 19, height: 16 },
          onPress: () => {
            // TODO: test camera on real device
            ImagePickerCoordinator.start({
              source: ImagePickerCoordinator.Source.Camera,
              onFinish: async ({ didCancel, assets }) => {
                if (!didCancel && onBackgroundChange && assets[0].uri) {
                  await onBackgroundChange(
                    Utils.Files.pickerResponseToFile(assets[0]),
                    assets[0].uri,
                  )
                }
              },
            })
          },
        },
        availableBackground && {
          label: t('header.userGroupProfile.photoPicker.action.delete'),
          style: 'destructive',
          iconGlyph: trashIcon,
          iconProps: { width: 17, height: 18 },
          onPress: async () => {
            if (onBackgroundChange) {
              await onBackgroundChange(null, null)
            }
          },
        },
      ])}
      ref={ref}
      title={
        availableBackground
          ? t('header.userGroupProfile.photoPicker.phrase.changePhoto')
          : t('header.userGroupProfile.photoPicker.phrase.uploadPhoto')
      }
    />
  ),
)

export default UserGroupProfileActions
