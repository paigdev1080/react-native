import React, { useCallback, useEffect, useState } from 'react'
import { useMutation } from '@apollo/client'
import { useNavigation } from '@react-navigation/native'
import { StackScreenProps } from '@react-navigation/stack'

import CrossIcon from 'assets/images/icons/cross.svg'
import SortIcon from 'assets/images/icons/sort.svg'

import updateProfileMutation from 'graphql/mutations/updateProfile.graphql'
import meQuery from 'graphql/queries/me.graphql'

import { useApp } from 'services/app'
import t from 'services/i18n'
import { showError } from 'services/toast'

import Utils from 'utils'

import { HeaderButton } from 'components/new/ui'
import { Column, Text } from 'components/ui'

import { ActionButton, TextInput, TextInputContainer } from './styles'

type Props = StackScreenProps<Record<string, any | undefined>> & {
  onFinish?: () => void
}

// TODO: localize
function EditStatusScreen({ onFinish }: Props) {
  const [statusMessage, setStatusMessage] = useState<string | undefined>(undefined)
  const [loading, setLoading] = useState(false)

  const [updateProfile] = useMutation(updateProfileMutation, {
    refetchQueries: [{ query: meQuery }],
  })
  const navigation = useNavigation()
  const { viewer } = useApp()

  useEffect(() => {
    if (viewer?.profile?.statusMessage) {
      setStatusMessage(viewer.profile.statusMessage)
    }
  }, [viewer])

  const update = useCallback(
    async (message) => {
      try {
        setLoading(true)
        await updateProfile({
          variables: {
            statusMessage: message || null,
          },
        })
        onFinish?.()
      } catch (error: any) {
        setLoading(false)
        showError({
          title: t('common.toastMessage.error.title'),
          message: Utils.Error.formatMessage(error.message),
        })
      }
    },
    [updateProfile, onFinish],
  )

  const handleUpdate = useCallback(async () => {
    update(statusMessage)
  }, [statusMessage, update])

  useEffect(() => {
    navigation.setOptions({
      renderAccessory: viewer?.profile?.statusMessage
        ? ({ tintColor }) => (
            <HeaderButton
              alignStart
              onPress={() => {
                setStatusMessage(undefined)
                update(undefined)
              }}
            >
              <CrossIcon fill={tintColor} ml="6px" />
            </HeaderButton>
          )
        : null,
    })
  }, [navigation, update, viewer])

  return (
    <Column pb={5} justifyBetween stretch>
      <Column backgroundColor="primary" p={5}>
        <TextInputContainer>
          <SortIcon fill="accent" />
          <TextInput
            ml={5}
            placeholder="Current status"
            value={statusMessage}
            onChangeText={setStatusMessage}
          />
        </TextInputContainer>
      </Column>
      <ActionButton disabled={loading} mx={6} onPress={handleUpdate}>
        <Text color="textContrast" fontSize={2} semiBold>
          Update
        </Text>
      </ActionButton>
    </Column>
  )
}

export default EditStatusScreen
