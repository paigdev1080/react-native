import { useMemo } from 'react'
import { useQuery } from '@apollo/client'

import find from 'lodash/find'

import contactsQuery from 'graphql/queries/contacts.graphql'
import requestQuery from 'graphql/queries/request.graphql'
import walletsQuery from 'graphql/queries/wallets.graphql'

export function useRequestData(requestId?: string) {
  // TODO: replace when contact by user id query is implemented
  const { data: contactsData } = useQuery(contactsQuery, {
    variables: { limit: 1000 },
    skip: !requestId,
  })
  // --
  const { data: requestData } = useQuery(requestQuery, {
    variables: { id: requestId },
    skip: !requestId,
  })
  const { data: walletsData } = useQuery(walletsQuery, { skip: !requestId })

  return useMemo(() => {
    const contacts = contactsData?.contacts?.rows
    const request = requestData?.request
    const wallets = walletsData?.wallets
    if (!contacts || !request || !wallets) return undefined

    return {
      amount: request.amount,
      contact: find(contacts, (contact) => contact.user.id === request.fromUserId),
      wallet: find(wallets, (wallet) => wallet.coin === request.coin),
    }
  }, [contactsData, requestData, walletsData])
}
