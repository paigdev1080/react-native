import React, { ElementRef, useCallback, useRef, useState } from 'react'
import { ApolloCache, useMutation, useQuery } from '@apollo/client'
import { StackScreenProps } from '@react-navigation/stack'

import isEmpty from 'lodash/isEmpty'
import reject from 'lodash/reject'

import { blockedUserIcon } from 'assets/images'

import unblockContactMutation from 'graphql/mutations/unblockContact.graphql'
import contactsQuery from 'graphql/queries/contacts.graphql'

import t, { useScopedI18n } from 'services/i18n'
import { showError } from 'services/toast'

import Utils from 'utils'

import { PromptSheet, SelectableContactList } from 'components/blocks'
import { BottomSheet, Column, Icon, Text } from 'components/ui'

type Props = StackScreenProps<Record<string, any | undefined>, string>

const cQuery = {
  query: contactsQuery,
  variables: {
    limit: 50,
    blocked: true,
    sort: {
      column: 'login',
      order: 'asc',
    },
  },
}

const removeContact = (cache: ApolloCache<any>, contactId, query: any) => {
  const data: any = cache.readQuery(query)

  if (!data) {
    return
  }

  const rows = reject(data.contacts?.rows, { id: contactId })
  cache.writeQuery({ ...query, data: { contacts: { ...data.contacts, rows } } })
}

function BlockedScreen(props: Props) {
  const [subject, setSubject] = useState<Api.Contact | null>(null)
  const sheetRef = useRef<ElementRef<typeof BottomSheet>>(null)
  const s = useScopedI18n('screen.blocked')

  const [unblockContact] = useMutation(unblockContactMutation, {
    update: (cache) => {
      removeContact(cache, subject?.id, cQuery)
    },
  })

  const { data, loading } = useQuery(cQuery.query, {
    variables: cQuery.variables,
    fetchPolicy: 'cache-and-network',
    nextFetchPolicy: 'cache-first',
  })

  const handleContactPress = useCallback((contact: Api.Contact) => {
    sheetRef.current?.show()
    setSubject(contact)
  }, [])

  const handlePromptClose = useCallback(() => {
    setSubject(null)
  }, [])

  const handleUnblock = useCallback(async () => {
    try {
      await unblockContact({ variables: { userId: subject?.user?.id } })
    } catch (error: any) {
      showError({
        title: t('common.toastMessage.error.title'),
        message: Utils.Error.formatMessage(error.message),
      })
    }
  }, [subject, unblockContact])

  const nickname = Utils.User.getNickname(subject?.user)

  if (loading) {
    return null
  }

  if (isEmpty(data?.contacts?.rows)) {
    return (
      <Column alignCenter justifyCenter stretch>
        <Icon glyph={blockedUserIcon} height={87} mb={5} width={79} />
        <Text color="textDescription">{s('phrase.noBlocked')}</Text>
      </Column>
    )
  }

  return (
    <>
      <SelectableContactList contacts={data?.contacts?.rows} onContactPress={handleContactPress} />

      <PromptSheet
        message={s('prompt.unblock.message', { nickname })}
        negativeButton={{
          title: s('prompt.unblock.negativeButton'),
        }}
        positiveButton={{
          title: s('prompt.unblock.positiveButton'),
          onPress: handleUnblock,
        }}
        ref={sheetRef}
        title={s('prompt.unblock.title')}
        onClose={handlePromptClose}
      />
    </>
  )
}

export default BlockedScreen
