import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { useMutation } from '@apollo/client'
import { useNavigation } from '@react-navigation/native'
import { StackScreenProps } from '@react-navigation/stack'

import PhotoAddIcon from 'assets/images/icons/photoAdd.svg'
import ThreeDotsIcon from 'assets/images/threeDots.svg'

import updateProfileMutation from 'graphql/mutations/updateProfile.graphql'

import { UploadPhotoType } from 'services/api/handlers/uploader'
import { useApp } from 'services/app'
import t, { useScopedI18n } from 'services/i18n'
import Shared from 'services/shared'
import { showError } from 'services/toast'

import Utils from 'utils'

import { ImageOptionsCoordinator } from 'coordinators'

import { UserImage } from 'components/blocks'
import { LoaderModal } from 'components/blocks/modals'
import { ActionSheet, HeaderButton } from 'components/new/ui'
import { Column, Text } from 'components/ui'

import { ActionButton, BackgroundImage } from './styles'

type Props = StackScreenProps<Record<string, any | undefined>> & {
  onStatusEdit?: () => void
}

enum Option {
  EditStatus = 1,
  EditBackground,
}

function EditProfileScreen({ onStatusEdit }: Props) {
  const [loading, setLoading] = useState(false)
  const [optionsActionSheetVisible, setOptionsActionSheetVisible] = useState(false)

  const navigation = useNavigation()
  const { viewer } = useApp()
  const s = useScopedI18n('screen.editProfile')
  const [updateProfile] = useMutation(updateProfileMutation)

  const nickname = Utils.User.getNickname(viewer)

  const actionSheetOptions = useMemo(
    () => [
      {
        id: Option.EditStatus,
        title: 'Edit status message',
      },
      {
        id: Option.EditBackground,
        title: 'Edit background',
      },
    ],
    [],
  )

  const handleChangePhoto = useCallback(() => {
    ImageOptionsCoordinator.start({
      deleteOptionEnabled: !!viewer?.profile?.avatar?.url,
      onDelete: async () => {
        await updateProfile({ variables: { photoUrl: null } })
      },
      onFinish: async ({ assets, didCancel }) => {
        if (!assets?.length || didCancel) return

        try {
          setLoading(true)
          const response = await Shared.getApi().uploader.uploadPhoto({
            image: Utils.Files.pickerResponseToFile(assets[0]),
            type: UploadPhotoType.ProfilePhoto,
          })
          await updateProfile({ variables: { photoUrl: response.url } })
        } catch (error: any) {
          showError({
            title: t('common.toastMessage.error.title'),
            message: Utils.Error.formatMessage(error.message),
          })
        } finally {
          setLoading(false)
        }
      },
    })
  }, [viewer, updateProfile])

  // TODO: temp copypaste
  const handleChangeBackground = useCallback(() => {
    ImageOptionsCoordinator.start({
      deleteOptionEnabled: !!viewer?.profile?.background?.large?.url,
      onDelete: async () => {
        await updateProfile({ variables: { backgroundUrl: null } })
      },
      onFinish: async ({ assets, didCancel }) => {
        if (!assets?.length || didCancel) return

        try {
          setLoading(true)
          const response = await Shared.getApi().uploader.uploadPhoto({
            image: Utils.Files.pickerResponseToFile(assets[0]),
            type: UploadPhotoType.ProfileBackground,
          })
          await updateProfile({ variables: { backgroundUrl: response.url } })
        } catch (error: any) {
          showError({
            title: t('common.toastMessage.error.title'),
            message: Utils.Error.formatMessage(error.message),
          })
        } finally {
          setLoading(false)
        }
      },
    })
  }, [viewer, updateProfile])
  // --

  const handleActionSheetClose = useCallback(
    (optionId) => {
      setOptionsActionSheetVisible(false)
      switch (optionId) {
        case Option.EditStatus:
          onStatusEdit?.()
          break
        default:
          break
      }
    },
    [onStatusEdit],
  )

  const handleActionSheetSelect = useCallback(
    (optionId) => {
      setOptionsActionSheetVisible(false)
      switch (optionId) {
        case Option.EditBackground:
          handleChangeBackground()
          break
        default:
          break
      }
    },
    [handleChangeBackground],
  )

  useEffect(() => {
    navigation.setOptions({
      renderAccessory: ({ tintColor }) => (
        <HeaderButton
          onPress={() => {
            setOptionsActionSheetVisible(true)
          }}
        >
          <ThreeDotsIcon fill={tintColor} mr={3} />
        </HeaderButton>
      ),
    })
  }, [navigation])

  return (
    <Column backgroundColor="primary" px={6} py={5} alignCenter>
      <BackgroundImage image={viewer?.profile?.background?.large?.url} />
      <UserImage
        image={viewer?.profile?.avatar?.medium?.url}
        labelColorString={viewer?.id}
        size={120}
      />
      <ActionButton mt={3} onPress={handleChangePhoto}>
        <PhotoAddIcon fill="textContrast" mb={2} />
        <Text color="textContrast" ml={3} medium>
          {s('button.changePhoto')}
        </Text>
      </ActionButton>
      <Text fontSize={2} mt={5} numberOfLines={1} semiBold>
        {nickname}
      </Text>
      {!!viewer?.profile?.statusMessage && (
        <Text mt={3} numberOfLines={3} alignCenter>
          {viewer.profile.statusMessage}
        </Text>
      )}
      <ActionSheet
        options={actionSheetOptions}
        visible={optionsActionSheetVisible}
        onClose={handleActionSheetClose}
        onSelect={handleActionSheetSelect}
      />
      <LoaderModal visible={loading} />
    </Column>
  )
}

export default EditProfileScreen
