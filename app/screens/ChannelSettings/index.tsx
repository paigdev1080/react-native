import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { useMutation, useQuery } from '@apollo/client'
import { StackScreenProps } from '@react-navigation/stack'

import concat from 'lodash/concat'
import map from 'lodash/map'
import without from 'lodash/without'

import { chevronRightIcon } from 'assets/images'

import createChannelMutation from 'graphql/mutations/chat/createChannel.graphql'
import updateChannelMutation from 'graphql/mutations/chat/updateChannel.graphql'
import channelsQuery from 'graphql/queries/chat/channels.graphql'
import contactsQuery from 'graphql/queries/contacts.graphql'

import { CHANNELS_QUERY_LIMIT, ChatChannelKind, ChatChannelVisibility } from 'constants/values'

import { UploadPhotoType } from 'services/api/handlers/uploader'
import t from 'services/i18n'
import Shared from 'services/shared'
import { showError } from 'services/toast'

import Utils from 'utils'

import {
  ChannelInviteLink,
  FloatingButton,
  SelectableContactList,
  SelectedContacts,
} from 'components/blocks'
import { LoaderModal } from 'components/blocks/modals'
import { Column, Icon, Text } from 'components/ui'

import { ChosenRadio, ChosenRadioCircle, NotChosenRadio, RadioButtonContainer } from './styles'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onFinish?: (channel: Api.ChatChannel) => void
}

function ChannelSettingsScreen({ onFinish, route }: Props) {
  const [loading, setLoading] = useState(false)
  const [channelVisibility, setChannelVisibility] = useState(ChatChannelVisibility.Private)
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [chosenContacts, setChosenContacts] = useState<Api.Contact[]>([])

  const [createChannel] = useMutation(createChannelMutation, {
    // TODO: hotfix for lack of proper channel updater
    refetchQueries: [{ query: channelsQuery, variables: { limit: CHANNELS_QUERY_LIMIT } }],
  })
  const [updateChannel] = useMutation(updateChannelMutation)

  const channelData = route.params?.data as App.ChannelCreateData | undefined

  const radioOptions = useMemo(
    () => [
      {
        id: ChatChannelVisibility.Private,
        title: 'Private Channel',
      },
      {
        id: ChatChannelVisibility.Public,
        title: 'Public Channel',
      },
    ],
    [],
  )

  const { data } = useQuery(contactsQuery, {
    variables: {
      limit: 999, // TODO: add proper paging
      sort: { column: 'login', order: 'asc' },
    },
    fetchPolicy: 'cache-and-network',
  })

  useEffect(() => {
    const newChosenContacts = [] as any
    data?.contacts?.rows.forEach((row) => {
      if (selectedIds.indexOf(row.user?.id) !== -1) {
        newChosenContacts.push(row)
      }
    })
    setChosenContacts(newChosenContacts)
  }, [data, selectedIds])

  const handleContactToggleSelection = (contact: Api.Contact, selected: boolean) => {
    setSelectedIds((prevState) =>
      selected ? concat(prevState, contact.user.id) : without(prevState, contact.user.id),
    )
  }

  const handleFinish = useCallback(async () => {
    if (!channelData?.name) return

    try {
      setLoading(true)
      let channel: Api.ChatChannel
      const createChannelResult = await createChannel({
        variables: {
          kind: ChatChannelKind.Broadcast,
          name: channelData.name,
          description: channelData.description,
          participants: map(selectedIds, (userId) => ({ userId })),
          visibility: channelVisibility,
          invitationToken: channelData.invitationToken,
        },
      })

      channel = createChannelResult?.data?.createChannel
      if (!channel) return

      if (channelData?.file) {
        const response = await Shared.getApi().uploader.uploadPhoto({
          image: channelData.file,
          type: UploadPhotoType.ProfilePhoto,
        })

        if (response.url) {
          const updateChannelResult = await updateChannel({
            variables: {
              channelId: channel.id,
              avatarUrl: response.url,
            },
          })
          channel = updateChannelResult?.data?.updateChannel
        }
      }

      setLoading(false)
      onFinish?.(channel)
    } catch (error: any) {
      setLoading(false)
      showError({
        title: t('common.toastMessage.error.title'),
        message: Utils.Error.formatMessage(error.message),
      })
    }
  }, [channelData, channelVisibility, createChannel, selectedIds, updateChannel, onFinish])

  const canContinue =
    channelVisibility === ChatChannelVisibility.Private ||
    (channelVisibility === ChatChannelVisibility.Public && selectedIds.length)

  return (
    <Column pt={5} stretch>
      <Column px={5}>
        <Text fontSize={2} mb={5} semiBold>
          Channel Type
        </Text>

        <Column mb={7}>
          {radioOptions &&
            radioOptions.map((option) => (
              <RadioButtonContainer
                key={option.id}
                mb={5}
                onPress={() => setChannelVisibility(option.id)}
              >
                {(option.id === channelVisibility && (
                  <ChosenRadioCircle
                    border="2px solid #0073F7"
                    borderRadius="9px"
                    height={18}
                    mr={3}
                    width={18}
                  >
                    <ChosenRadio
                      backgroundColor="#0073F7"
                      borderRadius={4}
                      height={10}
                      ml={1}
                      mt={1}
                      width={10}
                    />
                  </ChosenRadioCircle>
                )) || (
                  <NotChosenRadio
                    border="2px solid #B2B2B2"
                    borderRadius="9px"
                    height={18}
                    mr={3}
                    width={18}
                  />
                )}
                <Text>{option.title}</Text>
              </RadioButtonContainer>
            ))}
        </Column>

        {channelVisibility === ChatChannelVisibility.Private && (
          <ChannelInviteLink
            channelInfo={{ name: channelData?.name }}
            invitationToken={channelData?.invitationToken}
          />
        )}

        {channelVisibility === ChatChannelVisibility.Public && (
          <SelectedContacts contacts={chosenContacts} />
        )}
      </Column>

      {channelVisibility === ChatChannelVisibility.Public && (
        <SelectableContactList
          contacts={data?.contacts?.rows || []}
          selectedIds={selectedIds}
          selectable
          onContactToggleSelection={handleContactToggleSelection}
        />
      )}

      <FloatingButton
        bottom={4}
        disabled={!canContinue}
        icon={({ tintColor }) => (
          <Icon glyph={chevronRightIcon} height={16} tintColor={tintColor} width={9} />
        )}
        right={5}
        onPress={handleFinish}
      />

      <LoaderModal visible={loading} />
    </Column>
  )
}

export default ChannelSettingsScreen
