import React, { ElementRef, useCallback, useMemo, useRef } from 'react'
import { Alert } from 'react-native'
import { ApolloCache, useMutation, useQuery } from '@apollo/client'
import { StackScreenProps } from '@react-navigation/stack'
import { Field, Form } from 'react-final-form'
import validate from 'validate.js'

import { bellIcon, blockIcon, pencilIcon, peopleIcon, trashBinIcon } from 'assets/images'

import blockContactMutation from 'graphql/mutations/blockContact.graphql'
import createChannelMutation from 'graphql/mutations/chat/createChannel.graphql'
import deleteDirectChannelMutation from 'graphql/mutations/chat/deleteDirectChannel.graphql'
import muteChannelMutation from 'graphql/mutations/chat/muteChannel.graphql'
import unmuteChannelMutation from 'graphql/mutations/chat/unmuteChannel.graphql'
import setContactNicknameMutation from 'graphql/mutations/setContactNickname.graphql'
import unblockContactMutation from 'graphql/mutations/unblockContact.graphql'
import attachmentsQuery from 'graphql/queries/chat/attachments.graphql'
import directChannelQuery from 'graphql/queries/chat/directChannel.graphql'
import userQuery from 'graphql/queries/user.graphql'

import { ChatAttachmentKind } from 'constants/enums'
import { ChatChannelKind, USER_NICKNAME_MIN_LENGTH } from 'constants/values'

import t, { useScopedI18n } from 'services/i18n'
import { showError, showSuccess } from 'services/toast'

import Utils from 'utils'

import { AttachmentsPreview, GenericSheet } from 'components/blocks'
import { Button, Column, Icon, Row, ScrollView, Switch, Text, TextInput } from 'components/ui'

import Option from './Option'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onAttachmentsOpen?: (channelId: string) => void
  onChannelDelete?: (channelId: string) => void
  onOpenConversation: (channel: Api.ChatChannel) => void
}

enum FormFields {
  Nickname = 'nickname',
}

type FormValues = {
  [FormFields.Nickname]: string
}

const toggleMuted = (cache: ApolloCache<any>, channelId: string, muted: boolean) => {
  const entity = { __typename: 'ChatChannel', id: channelId }

  cache.modify({
    id: cache.identify(entity),
    fields: { muted: () => muted },
  })
}

const updateBlockedAt = (cache: ApolloCache<any>, contactId: string, blockedAt: string | null) => {
  const entity = { __typename: 'Contact', id: contactId }

  cache.modify({
    id: cache.identify(entity),
    fields: { blockedAt: () => blockedAt },
  })
}

const updateNickname = (cache: ApolloCache<any>, contact: Api.Contact) => {
  const entity = { __typename: 'ChatContact', id: contact.id }

  cache.modify({
    id: cache.identify(entity),
    fields: {
      nickname: () => contact.nickname,
    },
  })
}

// TODO: add ability to delete conversation with user. there's no fitting mutation on backend atm
function UserProfileScreen({
  route,
  onAttachmentsOpen,
  onChannelDelete,
  onOpenConversation,
}: Props) {
  const s = useScopedI18n('screen.userProfile')
  const userId = route?.params?.userId
  const statusRef = useRef<ElementRef<typeof GenericSheet>>(null)

  const { data: userData } = useQuery(userQuery, {
    variables: { id: userId },
    fetchPolicy: 'cache-and-network',
    skip: !userId,
  })
  const contactId = userData?.user?.contact?.id
  const blocked = userData?.user?.contact ? !!userData?.user?.contact?.blockedAt : true
  const nickname = Utils.User.getNickname(userData?.user)

  const { data: channelData } = useQuery(directChannelQuery, {
    variables: { userId },
    skip: !userId,
  })
  const channelId = channelData?.directChannel?.id
  const muted = channelData?.directChannel?.muted

  const { data: attachmentsData } = useQuery(attachmentsQuery, {
    variables: {
      channelId,
      limit: 1,
      kinds: [
        ChatAttachmentKind.Animation,
        ChatAttachmentKind.Image,
        ChatAttachmentKind.Link,
        ChatAttachmentKind.Video,
      ],
    },
    skip: !channelId,
    fetchPolicy: 'cache-and-network',
  })
  const hasAttachments = !!attachmentsData?.attachments?.totalCount

  const constraints = useMemo(
    () => ({
      [FormFields.Nickname]: {
        presence: {
          allowEmpty: false,
          message: `^${s('sheet.editNickname.form.error.nicknameRequired')}`,
        },
        length: {
          minimum: USER_NICKNAME_MIN_LENGTH,
          message: `^${s('sheet.editNickname.form.error.nicknameLength', {
            minLength: USER_NICKNAME_MIN_LENGTH,
          })}`,
        },
      },
    }),
    [s],
  )

  const [blockContact] = useMutation(blockContactMutation, {
    update: (cache, { data }) => {
      updateBlockedAt(cache, contactId, data.blockContact.blockedAt)
    },
  })

  const [unblockContact] = useMutation(unblockContactMutation, {
    update: (cache) => {
      updateBlockedAt(cache, contactId, null)
    },
  })

  const [muteChannel] = useMutation(muteChannelMutation, {
    update: (cache, { data }) => {
      if (data.muteChannel.ok) {
        toggleMuted(cache, channelId, true)
      }
    },
  })

  const [unmuteChannel] = useMutation(unmuteChannelMutation, {
    update: (cache, { data }) => {
      if (data.unmuteChannel.ok) {
        toggleMuted(cache, channelId, false)
      }
    },
  })

  const [createChannel] = useMutation(createChannelMutation, {
    onCompleted: (data) => {
      onOpenConversation(data.createChannel)
    },
  })

  const [setContactNickname] = useMutation(setContactNicknameMutation, {
    update: (cache, { data }) => {
      updateNickname(cache, data.setContactNickname)
    },
  })

  const [deleteDirectChannel] = useMutation(deleteDirectChannelMutation)

  const handleBlock = useCallback(async () => {
    try {
      await blockContact({ variables: { userId } })
    } catch (error: any) {
      showError({
        title: t('common.toastMessage.error.title'),
        message: Utils.Error.formatMessage(error.message),
      })
    }
  }, [userId, blockContact])

  const handleUnblock = useCallback(async () => {
    try {
      await unblockContact({ variables: { userId } })
    } catch (error: any) {
      showError({
        title: t('common.toastMessage.error.title'),
        message: Utils.Error.formatMessage(error.message),
      })
    }
  }, [userId, unblockContact])

  const handleMute = useCallback(async () => {
    try {
      await muteChannel({
        variables: { id: channelId },
        optimisticResponse: () => ({
          muteChannel: {
            __typename: 'Result',
            ok: true,
          },
        }),
      })
    } catch (error: any) {
      showError({
        title: t('common.toastMessage.error.title'),
        message: Utils.Error.formatMessage(error.message),
      })
    }
  }, [channelId, muteChannel])

  const handleUnmute = useCallback(async () => {
    try {
      await unmuteChannel({
        variables: { id: channelId },
        optimisticResponse: () => ({
          unmuteChannel: {
            __typename: 'Result',
            ok: true,
          },
        }),
      })
    } catch (error: any) {
      showError({
        title: t('common.toastMessage.error.title'),
        message: Utils.Error.formatMessage(error.message),
      })
    }
  }, [channelId, unmuteChannel])

  const handleNotificationsChange = useCallback(
    (nextValue) => (nextValue ? handleUnmute() : handleMute()),
    [handleMute, handleUnmute],
  )

  const handleChangeNicknamePress = useCallback(() => {
    statusRef.current?.show()
  }, [])

  const handleChangeNickname = useCallback(
    async (value: string) => {
      try {
        await setContactNickname({
          variables: { userId, nickname: value },
        })

        showSuccess({
          title: s('toastMessage.nicknameChanged.title'),
          message: s('toastMessage.nicknameChanged.message'),
        })
      } catch (error: any) {
        showError({
          title: t('common.toastMessage.error.title'),
          message: Utils.Error.formatMessage(error.message),
        })
      }
    },
    [userId, s, setContactNickname],
  )

  const handleCreateGroup = useCallback(async () => {
    try {
      await createChannel({
        variables: {
          kind: ChatChannelKind.Group,
          name: t('data.chatChannel.misc.singleUserGroupName', { nickname }),
          participants: [{ userId }],
        },
      })
    } catch (error: any) {
      showError({
        title: t('common.toastMessage.error.title'),
        message: Utils.Error.formatMessage(error.message),
      })
    }
  }, [userId, createChannel, nickname])

  const handleAttachmentsViewMore = useCallback(() => {
    const id = channelData?.directChannel?.id
    if (!id) return

    onAttachmentsOpen?.(id)
  }, [channelData, onAttachmentsOpen])

  const handleDeleteChannel = useCallback(async () => {
    if (!channelId) return

    try {
      Alert.alert(
        'Are you sure?',
        'Do you want to delete conversation. This action is irreversible',
        [
          {
            text: 'Delete',
            style: 'destructive',
            onPress: async () => {
              await deleteDirectChannel({ variables: { id: channelId } })
              onChannelDelete?.(String(channelId))
            },
          },
          { text: 'Cancel', style: 'cancel' },
        ],
      )
    } catch (error: any) {
      showError({
        title: t('common.toastMessage.error.title'),
        message: Utils.Error.formatMessage(error.message),
      })
    }
  }, [channelId, deleteDirectChannel, onChannelDelete])

  if (!userData || !channelData) {
    return null
  }

  return (
    <>
      <ScrollView py={11}>
        <Text color="userProfile.section.color" mb={3} mx={6} semiBold>
          {s('phrase.activities')}
        </Text>

        <Option
          renderIcon={() => <Icon glyph={peopleIcon} height={14} width={22} />}
          title={s('button.createGroup', { nickname })}
          onPress={handleCreateGroup}
        />

        <Option
          renderIcon={() => <Icon glyph={pencilIcon} size={19} />}
          title={s('button.changeNickname')}
          onPress={handleChangeNicknamePress}
        />

        {!!channelId && (
          <Option
            renderAccessory={() => <Switch value={!muted} onChange={handleNotificationsChange} />}
            renderIcon={() => <Icon glyph={bellIcon} size={20} />}
            title={s('button.notifications')}
            onPress={() => handleNotificationsChange(muted)}
          />
        )}

        <Column backgroundColor="userProfile.separator.bg" height={1} mx={5} my={3} />

        {hasAttachments && (
          <>
            <AttachmentsPreview
              channelId={channelId}
              px={5}
              onViewMore={handleAttachmentsViewMore}
            />
            <Column backgroundColor="userProfile.separator.bg" height={1} mx={5} my={3} />
          </>
        )}

        {!!channelId && (
          <Option
            renderIcon={() => <Icon glyph={trashBinIcon} height={18} width={14} />}
            title={s('button.deleteConversation')}
            onPress={handleDeleteChannel}
          />
        )}

        <Option
          renderIcon={() => <Icon glyph={blockIcon} size={20} />}
          title={blocked ? s('button.unblockContact') : s('button.blockContact')}
          onPress={blocked ? handleUnblock : handleBlock}
        />
      </ScrollView>

      <GenericSheet
        ref={statusRef}
        renderContent={({ hide }) => (
          <Form
            initialValues={{ [FormFields.Nickname]: nickname }}
            render={({ form, submitting, handleSubmit }) => {
              const errors = Utils.Form.getFormErrors<FormValues>(form, FormFields)

              return (
                <Column>
                  <Field name={FormFields.Nickname}>
                    {({ input: { value, onChange } }) => (
                      <TextInput
                        disabled={submitting}
                        label={s('sheet.editNickname.form.label.nickname')}
                        value={value}
                        onChange={onChange}
                      />
                    )}
                  </Field>

                  {!!errors[FormFields.Nickname] && (
                    <Text color="statusNegative" fontSize={0} mt={3}>
                      {errors[FormFields.Nickname]}
                    </Text>
                  )}

                  <Row mt={6} justifyCenter>
                    <Button
                      title={s('sheet.editNickname.button.cancel')}
                      secondary
                      small
                      onPress={hide}
                    />

                    <Button
                      disabled={submitting}
                      ml={4}
                      title={s('sheet.editNickname.button.update')}
                      small
                      tertiary
                      onPress={handleSubmit}
                    />
                  </Row>
                </Column>
              )
            }}
            validate={(values) => validate(values, constraints)}
            onSubmit={async (values: FormValues) => {
              hide()
              await handleChangeNickname(values[FormFields.Nickname])
            }}
          />
        )}
        title={s('sheet.editNickname.title')}
      />
    </>
  )
}

export default UserProfileScreen
