import React, { useCallback, useState } from 'react'
import { useMutation, useQuery } from '@apollo/client'
import { StackScreenProps } from '@react-navigation/stack'

import { bellIcon, blockIcon, pencilIcon, peopleIcon, trashBinIcon } from 'assets/images'

import blockContactMutation from 'graphql/mutations/blockContact.graphql'
import unblockContactMutation from 'graphql/mutations/unblockContact.graphql'
import userQuery from 'graphql/queries/user.graphql'

import t, { useScopedI18n } from 'services/i18n'
import { showError } from 'services/toast'

import Utils from 'utils'

import { Column, Icon, ScrollView, Switch, Text } from 'components/ui'

import Option from './Option'

type Props = StackScreenProps<Record<string, any | undefined>, string>

function UserProfileScreen({ route }: Props) {
  const [blocked, setBlocked] = useState(false)
  const [notificationsEnabled, setNotificationsEnabled] = useState(false)
  const s = useScopedI18n('screen.userProfile')

  const userId = route?.params?.userId

  const { data: uData } = useQuery(userQuery, {
    variables: { id: userId },
  })

  const [blockContact] = useMutation(blockContactMutation, {
    onCompleted: () => {
      setBlocked(true)
    },
  })

  const [unblockContact] = useMutation(unblockContactMutation, {
    onCompleted: () => {
      setBlocked(false)
    },
  })

  const handleBlock = useCallback(async () => {
    try {
      await blockContact({ variables: { userId } })
    } catch (error) {
      showError({
        title: t('common.toastMessage.error.title'),
        message: Utils.Error.formatMessage(error.message),
      })
    }
  }, [userId, blockContact])

  const handleUnblock = useCallback(async () => {
    try {
      await unblockContact({ variables: { userId } })
    } catch (error) {
      showError({
        title: t('common.toastMessage.error.title'),
        message: Utils.Error.formatMessage(error.message),
      })
    }
  }, [userId, unblockContact])

  const handleNotificationsChange = useCallback((nextValue) => {
    setNotificationsEnabled(nextValue)
  }, [])

  if (!uData) {
    return null
  }

  const nickname = Utils.User.getNickname(uData.user)

  return (
    <ScrollView py={11}>
      <Text color="userProfile.section.color" mb={3} mx={6} semiBold>
        {s('phrase.activities')}
      </Text>

      <Option
        renderIcon={() => <Icon glyph={peopleIcon} height={14} width={22} />}
        title={s('button.createGroup', { nickname })}
      />

      <Option
        renderIcon={() => <Icon glyph={pencilIcon} size={19} />}
        title={s('button.changeNickname')}
      />

      <Option
        renderAccessory={() => (
          <Switch value={notificationsEnabled} onChange={handleNotificationsChange} />
        )}
        renderIcon={() => <Icon glyph={bellIcon} size={20} />}
        title={s('button.notifications')}
      />

      <Column backgroundColor="userProfile.separator.bg" height={1} mx={5} my={3} width="100%" />

      <Option
        renderIcon={() => <Icon glyph={trashBinIcon} height={20} width={14} />}
        title={s('button.deleteConversation')}
      />

      <Option
        renderIcon={() => <Icon glyph={blockIcon} size={20} />}
        title={blocked ? s('button.unblockContact') : s('button.blockContact')}
        onPress={blocked ? handleUnblock : handleBlock}
      />
    </ScrollView>
  )
}

export default UserProfileScreen
