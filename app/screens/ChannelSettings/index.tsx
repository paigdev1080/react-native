import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { useMutation, useQuery } from '@apollo/client'
import { StackScreenProps } from '@react-navigation/stack'

import map from 'lodash/map'
import noop from 'lodash/noop'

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

import { FABContainer } from 'screens/Chat/styles'
import { TextControl } from 'screens/CreateChannel/styles'
import List from 'screens/CreateConversation/List' // TODO: the hell ??!?!?!?!?!?!

import { ChannelInviteLink, UserImage } from 'components/blocks'
import { LoaderModal } from 'components/blocks/modals'
import { Column, GradientButton, Icon, Row, Text } from 'components/ui'

import {
  ChosenRadio,
  ChosenRadioCircle,
  NotChosenRadio,
  RadioButtonContainer,
  SelectLabel,
  SelectRow,
} from './styles'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onFinish?: (channel: Api.ChatChannel) => void
}

function ChannelSettingsScreen({ onFinish, route }: Props) {
  const [loading, setLoading] = useState(false)
  const [channelVisibility, setChannelVisibility] = useState(ChatChannelVisibility.Private)
  const [selectedIds, setSelectedIds] = useState([]) as any
  const [chosenContacts, setChosenContacts] = useState([])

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

  const handleItemToggleSelection = (contactUserId, nextSelected) => {
    const newSelectedIds = selectedIds.filter((selectedId) => {
      if (nextSelected === false) {
        return selectedId !== contactUserId
      }
      return true
    })
    if (nextSelected === true) {
      newSelectedIds.push(contactUserId)
    }
    setSelectedIds(newSelectedIds)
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

      console.log({ channel })

      setLoading(false)
      onFinish?.(channel)
    } catch (error) {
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
    <Column pl={16} pr={16} pt={5} stretch>
      <Text fontSize={2} mb={5} bold>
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
                  borderRadius={10}
                  height={18}
                  mr={3}
                  width={18}
                >
                  <ChosenRadio
                    backgroundColor="#0073F7"
                    borderRadius={10}
                    height={10}
                    ml={1}
                    mt={1}
                    width={10}
                  />
                </ChosenRadioCircle>
              )) || (
                <NotChosenRadio
                  border="2px solid #B2B2B2"
                  borderRadius={10}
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
        <Row mb={4}>
          <SelectRow
            border="1px solid #E6E6E6"
            borderRadius={10}
            py={chosenContacts.length ? '6px' : 0}
          >
            {(chosenContacts.length &&
              chosenContacts.map((contact: any) => (
                <SelectLabel
                  backgroundColor="#F1F1F1"
                  borderRadius={20}
                  key={contact.user.login}
                  mx={3}
                  my={1}
                >
                  <UserImage
                    image={contact.user.profile?.avatar?.medium?.url}
                    label={contact.user.login}
                    labelColorString={contact.user.id}
                    size={30}
                  />
                  <Text fontSize={0} numberOfLines={1} pl={4} pr={4}>
                    {contact.user.login}
                  </Text>
                </SelectLabel>
              ))) || (
              <TextControl
                autoCapitalize="none"
                autoCorrect={false}
                editable={false}
                height={46}
                pb={4}
                pl={4}
                placeholder="Add people"
                pt={4}
              />
            )}
          </SelectRow>
        </Row>
      )}

      {channelVisibility === ChatChannelVisibility.Public && (
        <List
          contacts={data?.contacts?.rows || []}
          selectedIds={selectedIds}
          selectable
          onItemPress={noop /* TODO: make callback optional */}
          onItemToggleSelection={handleItemToggleSelection}
        />
      )}

      <FABContainer bottom={9} right={5}>
        <GradientButton
          disabled={!canContinue}
          icon={({ tintColor }) => (
            <Icon glyph={chevronRightIcon} size={17} tintColor={tintColor} />
          )}
          secondary={false}
          onPress={handleFinish}
        />
      </FABContainer>
      <LoaderModal visible={loading} />
    </Column>
  )
}

export default ChannelSettingsScreen
