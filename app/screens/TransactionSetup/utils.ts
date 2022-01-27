import { useMemo, useState } from 'react'
import { useQuery } from '@apollo/client'

import find from 'lodash/find'

import channelQuery from 'graphql/queries/chat/channel.graphql'
import requestQuery from 'graphql/queries/request.graphql'
import userQuery from 'graphql/queries/user.graphql'
import walletsQuery from 'graphql/queries/wallets.graphql'

import { useApp } from 'services/app'

export function useRouteParams(params?: any) {
  const [userId, setUserId] = useState(undefined)
  const { viewer } = useApp()

  const { data: channelData } = useQuery(channelQuery, {
    variables: { channelId: params?.channelId },
    skip: !params?.channelId,
  })
  const { data: userData } = useQuery(userQuery, {
    variables: { id: userId },
    skip: !userId,
  })
  const { data: requestData } = useQuery(requestQuery, {
    variables: { id: params?.requestId },
    skip: !params?.requestId,
  })
  const { data: walletsData } = useQuery(walletsQuery, {
    skip: !params?.requestId && /* TODO: hotfix for flow update */ !params?.walletId /* -- */,
  })

  return useMemo(() => {
    if (params?.requestId) {
      const request = requestData?.request
      if (request) {
        setUserId(request.fromUserId)
      }

      if (!request || !userData?.user || !walletsData?.wallets) return undefined

      return {
        amount: request.amount,
        contact: userData.user.contact,
        wallet: find(walletsData.wallets, (wallet) => wallet.coin === request.coin),
      }
    }

    if (params?.channelId) {
      if (channelData?.channel) {
        setUserId(
          find(
            channelData.channel?.participants,
            (participant) => participant.user.id !== viewer?.id,
          )?.user?.id,
        )
      }

      if (!userData?.user) return undefined

      return {
        contact: userData.user.contact,
      }
    }

    // TODO: hotfix for flow update
    if (params?.walletId) {
      if (!walletsData?.wallets) return undefined

      return {
        wallet: find(walletsData.wallets, (wallet) => wallet.id === params.walletId),
      }
    }
    // --

    return undefined
  }, [params, viewer, channelData, requestData, userData, walletsData])
}
