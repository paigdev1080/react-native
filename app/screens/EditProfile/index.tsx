import React, { useCallback, useState } from 'react'
import { PixelRatio } from 'react-native'
import { useMutation } from '@apollo/client'
import { StackScreenProps } from '@react-navigation/stack'

import isEmpty from 'lodash/isEmpty'

import { pencilIcon } from 'assets/images'

import updateProfileMutation from 'graphql/mutations/updateProfile.graphql'

import { useApp } from 'services/app'
import t, { useScopedI18n } from 'services/i18n'
import { showError, showSuccess } from 'services/toast'

import Utils from 'utils'

import Header from 'screens/EditProfile/Header'
import { AVATAR_CONTAINER_HEIGHT } from 'screens/EditProfile/Header/styles'

import { Column, Row, ScrollView, Text } from 'components/ui'

import StatusForm from './StatusForm'
import { EditStatusContainer, EditStatusIcon } from './styles'

type Props = StackScreenProps<Record<string, any | undefined>>

const SCROLL_VIEW_OFFSET = PixelRatio.roundToNearestPixel(AVATAR_CONTAINER_HEIGHT / 2)

function EditProfileScreen(props: Props) {
  const [statusFormVisible, setStatusFormVisible] = useState(false)
  const [updatingProfile, setUpdatingProfile] = useState(false)

  const [updateProfile] = useMutation(updateProfileMutation)
  const { viewer } = useApp()
  const s = useScopedI18n('screen.editProfile')

  const nickname = Utils.User.getNickname(viewer)
  const storedStatus = viewer?.profile?.statusMessage || ''

  const handleUpdate = useCallback(
    async ({ statusMessage }: { statusMessage?: string }) => {
      const variables: { statusMessage?: string } = {}

      if (statusMessage) {
        variables.statusMessage = statusMessage
      }

      if (isEmpty(variables)) {
        return
      }

      try {
        setUpdatingProfile(true)

        await updateProfile({
          variables,
        })

        showSuccess({
          title: s('toastMessage.profileChanged.title'),
          message: s('toastMessage.profileChanged.message'),
        })
      } catch (error: any) {
        showError({
          title: t('common.toastMessage.error.title'),
          message: Utils.Error.formatMessage(error.message),
        })
      } finally {
        setStatusFormVisible(false)
        setUpdatingProfile(false)
      }
    },
    [s, updateProfile],
  )

  return (
    <>
      <Header
        onFinishUpdatingProfile={() => {
          setStatusFormVisible(false)
          setUpdatingProfile(false)
        }}
        onStartUpdatingProfile={() => {
          setUpdatingProfile(true)
        }}
      />
      <ScrollView mt={SCROLL_VIEW_OFFSET} p={6}>
        <Column mt={4} alignCenter>
          <Text fontSize={4} mb={2} numberOfLines={1} semiBold>
            {nickname}
          </Text>

          <Row height={24} mx={6} alignCenter>
            <Text mr={storedStatus ? 3 : 0} numberOfLines={1}>
              {storedStatus}
            </Text>
            <EditStatusContainer
              hasStatus={!!storedStatus}
              onPress={() => {
                setStatusFormVisible(true)
              }}
            >
              <EditStatusIcon glyph={pencilIcon} size={12} />
            </EditStatusContainer>
          </Row>
        </Column>
      </ScrollView>
      <StatusForm
        loading={updatingProfile}
        status={storedStatus}
        visible={statusFormVisible}
        onHide={() => {
          setStatusFormVisible(false)
        }}
        onSubmit={handleUpdate}
      />
    </>
  )
}

export default EditProfileScreen
