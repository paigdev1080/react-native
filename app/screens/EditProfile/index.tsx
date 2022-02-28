import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { useNavigation } from '@react-navigation/native'
import { StackScreenProps } from '@react-navigation/stack'

import PhotoAddIcon from 'assets/images/icons/photoAdd.svg'
import ThreeDotsIcon from 'assets/images/threeDots.svg'

import { useApp } from 'services/app'
import { useScopedI18n } from 'services/i18n'

import Utils from 'utils'

import { UserImage } from 'components/blocks'
import { ActionSheet, HeaderButton } from 'components/new/ui'
import { Column, Text } from 'components/ui'

import { ActionButton } from './styles'

type Props = StackScreenProps<Record<string, any | undefined>> & {
  onStatusEdit?: () => void
}

enum Option {
  EditStatus = 1,
  EditBackground,
}

function EditProfileScreen({ onStatusEdit }: Props) {
  const [actionSheetVisible, setActionSheetVisible] = useState(false)

  const navigation = useNavigation()
  const { viewer } = useApp()
  const s = useScopedI18n('screen.editProfile')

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

  const handleActionSheetClose = useCallback(
    (optionId) => {
      setActionSheetVisible(false)
      switch (optionId) {
        case Option.EditStatus:
          onStatusEdit?.()
          break
        case Option.EditBackground:
          break
        default:
          break
      }
    },
    [onStatusEdit],
  )

  useEffect(() => {
    navigation.setOptions({
      renderAccessory: ({ tintColor }) => (
        <HeaderButton
          onPress={() => {
            setActionSheetVisible(true)
          }}
        >
          <ThreeDotsIcon fill={tintColor} mr={3} />
        </HeaderButton>
      ),
    })
  }, [navigation])

  return (
    <Column backgroundColor="primary" px={6} py={5} alignCenter>
      <UserImage
        image={viewer?.profile?.avatar?.medium?.url}
        labelColorString={viewer?.id}
        size={120}
      />
      <ActionButton mt={3}>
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
        visible={actionSheetVisible}
        onClose={handleActionSheetClose}
      />
    </Column>
  )
}

export default EditProfileScreen
