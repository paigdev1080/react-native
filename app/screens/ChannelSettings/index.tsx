import React, { useCallback, useEffect, useState } from 'react'
import { Picker, Share, TouchableOpacity } from 'react-native'
import { useMutation, useQuery } from '@apollo/client'

import map from 'lodash/map'

import { chevronRightIcon, copyIcon, sharedIcon } from 'assets/images'

import createChannelMutation from 'graphql/mutations/chat/createChannel.graphql'
import contactsQuery from 'graphql/queries/contacts.graphql'

import { ChatChannelKind } from 'constants/values'

import t from 'services/i18n'
import { SafeAreaView } from 'services/safeArea'
import { showError, showSuccess } from 'services/toast'

import Utils from 'utils'

import { FABContainer } from 'screens/Chat/styles'
import { TextControl } from 'screens/CreateChannel/styles'
import List from 'screens/CreateConversation/List'
import { CloseButton, Content, Styles } from 'screens/DeFiStake/Modals/styles'

import { UserImage } from 'components/blocks'
import { Column, GradientButton, Icon, Image, Row, Text } from 'components/ui'

import {
  ButtonContainer,
  ChosenRadio,
  ChosenRadioCircle,
  InviteLinkChannel,
  NotChosenRadio,
  RadioButtonContainer,
  SelectLabel,
  SelectRow,
} from './styles'

type Props = {
  onOpenChannel: any
  route: any
  navigator?: any
}

type InviteLinkProps = {
  channelOptions: any
  navigator?: any
  onShare?: () => void
}

export const InviteLink = ({ channelOptions, navigator, onShare }: InviteLinkProps) => {
  const handleShare = async () => {
    try {
      const result = await Share.share({
        message: `Join ${channelOptions[0].title}`,
      })
      if (result.action === Share.sharedAction) {
        if (result.activityType) {
          // shared with activity type of result.activityType
        } else {
          // shared
        }
        onShare?.()
      } else if (result.action === Share.dismissedAction) {
        // dismissed
      }
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <Column>
      <Text fontSize={2} mb={5}>
        Invite Link
      </Text>
      <InviteLinkChannel border="1px solid #e6e6e6" borderRadius={10} mb={4}>
        <Picker>
          {channelOptions &&
            channelOptions.map((option) => (
              <Picker.Item key={option.id} label={option.title} value={option.id} />
            ))}
        </Picker>
      </InviteLinkChannel>
      <Row mb={4}>
        <ButtonContainer mr={4} px={4} py={3} width="49%" tertiary>
          <TouchableOpacity
            style={{ flexDirection: 'row' }}
            onPress={() => {
              navigator.clipboard.writeText(channelOptions[0].title)
              showSuccess({
                title: 'Copy',
                message: 'Copied',
              })
            }}
          >
            <Text color="textContrast" mr={4} numberOfLines={1}>
              <Icon glyph={copyIcon} mr={2} size={17} />
            </Text>
            <Text color="#fff">Copy</Text>
          </TouchableOpacity>
        </ButtonContainer>

        <ButtonContainer px={4} py={3} width="49%" tertiary>
          <TouchableOpacity style={{ flexDirection: 'row' }} onPress={handleShare}>
            <Text color="textContrast" mr={4} numberOfLines={1}>
              <Icon glyph={sharedIcon} mr={2} size={17} />
            </Text>
            <Text color="#fff">Share</Text>
          </TouchableOpacity>
        </ButtonContainer>
      </Row>
    </Column>
  )
}

function ChannelSettingsScreen({ onOpenChannel, route, navigator }: Props) {
  const kind = ChatChannelKind.Group
  const [selectedRadio, setSelectedRadio] = useState(1)
  const chooseRadio = (option) => setSelectedRadio(option.id)

  const selectable = kind === ChatChannelKind.Group

  const [selectedIds, setSelectedIds] = useState([]) as any
  const [chosenContacts, setChosenContacts] = useState([])
  const channelName = route.params?.channelName

  const channelOptions = [
    {
      id: 1,
      title: `sappchat/${channelName}`,
    },
  ]

  const radioOptions = [
    {
      id: 1,
      title: 'Private Channel',
    },
    {
      id: 2,
      title: 'Public Channel',
    },
  ]

  const { data } = useQuery(contactsQuery, {
    variables: { limit: 10, sort: { column: 'login', order: 'asc' } },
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

  const handleItemPress = (contactUserId) => {}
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

  const [createChannel] = useMutation(createChannelMutation, {
    onCompleted: (payload) => {
      onOpenChannel(payload.createChannel)
    },
  })

  const openChannel = useCallback(
    async (usersIds) => {
      try {
        await createChannel({
          variables: {
            kind,
            name: channelName,
            participants: map(usersIds, (userId) => ({ userId })),
          },
        })
      } catch (error) {
        showError({
          title: t('common.toastMessage.error.title'),
          message: Utils.Error.formatMessage(error.message),
        })
      }
    },
    [kind, createChannel],
  )

  const handleContinue = () => {
    if (selectedRadio === radioOptions[0].id) {
      openChannel(selectedIds)
    }
    if (selectedRadio === radioOptions[1].id && selectedIds.length) {
      openChannel(selectedIds)
    }
  }
  const canContinue = () => {
    if (selectedRadio === radioOptions[0].id) {
      return true
    }
    if (selectedRadio === radioOptions[1].id && selectedIds.length) {
      return true
    }
    return false
  }

  const onClose = () => {
    setVisible(false)
  }

  const [visible, setVisible] = useState<boolean>(false)

  return (
    <Column pl={16} pr={16} pt={5} stretch>
      <Text fontSize={2} mb={5}>
        Channel Type
      </Text>
      <Column mb={7}>
        {radioOptions &&
          radioOptions.map((option) => (
            <RadioButtonContainer key={option.id} mb={5} onPress={() => chooseRadio(option)}>
              {(option.id === selectedRadio && (
                <ChosenRadioCircle
                  border="2px solid #0073F7"
                  borderRadius={10}
                  height={18}
                  mr={4}
                  mt={2}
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
                  mr={4}
                  mt={2}
                  width={18}
                />
              )}
              <Text fontSize={2}>{option.title}</Text>
            </RadioButtonContainer>
          ))}
      </Column>

      {selectedRadio === radioOptions[0].id && (
        <InviteLink channelOptions={channelOptions} navigator={navigator} onShare={() => {}} />
      )}

      {selectedRadio === radioOptions[1].id && (
        <Row mb={4}>
          <SelectRow backgroundColor="#FFFFFF" border="1px solid #E6E6E6" borderRadius={10}>
            {(chosenContacts.length &&
              chosenContacts.map((contact: any) => (
                <SelectLabel
                  backgroundColor="#F1F1F1"
                  borderRadius={20}
                  flexShrink={1}
                  key={contact.user.login}
                  mb={4}
                  ml={4}
                  mr={4}
                  mt={4}
                >
                  <UserImage
                    image={contact.user.profile?.avatar?.medium?.url}
                    label={contact.user.login}
                    labelColorString={contact.user.id}
                    size={30}
                  />
                  <Text fontSize={0} numberOfLines={1} pb={2} pl={4} pr={4} pt={2}>
                    {contact.user.login}
                  </Text>
                </SelectLabel>
              ))) || (
              <TextControl
                autoCapitalize="none"
                autoCorrect={false}
                height={54}
                pb={4}
                pl={4}
                placeholder="Add people"
                pt={4}
              />
            )}
          </SelectRow>
        </Row>
      )}

      {selectedRadio === radioOptions[1].id && (
        <List
          contacts={data?.contacts?.rows || []}
          selectable={selectable}
          selectedIds={selectedIds}
          onItemPress={handleItemPress}
          onItemToggleSelection={handleItemToggleSelection}
        />
      )}

      <FABContainer bottom={6} right={5}>
        <GradientButton
          disabled={!canContinue()}
          icon={({ tintColor }) => (
            <Icon glyph={chevronRightIcon} size={17} tintColor={tintColor} />
          )}
          secondary={false}
          onPress={handleContinue}
        />
      </FABContainer>
    </Column>
  )
}

export default ChannelSettingsScreen
