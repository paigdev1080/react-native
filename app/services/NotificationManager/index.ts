import { useEffect } from 'react'
import { useSubscription } from '@apollo/client'

import chatUserQuery from 'graphql/queries/chat/user.graphql'
import stakesQuery from 'graphql/queries/stakes.graphql'
import userQuery from 'graphql/queries/user.graphql'
import notificationsSubscription from 'graphql/subscriptions/notifications.graphql'
import profileUpdatedSubscription from 'graphql/subscriptions/profileUpdated.graphql'

import { DeFiTransactionKind, NotificationKind, StakingPool } from 'constants/enums'

import EventBus from 'services/eventBus'

enum Actions {
  NotificationReceived = 'NotificationManager/NotificationReceived',
}

type NotificationPayload = {
  userId: string
  walletId?: string
  walletInId?: string
  walletOutId?: string
  pool?: StakingPool
  txId?: string
  kind?: DeFiTransactionKind
}
type NotificationReceivedCallback = (kind: NotificationKind, payload?: NotificationPayload) => void

const STAKES_REFETCH_NOTIFICATION_KINDS = new Set([
  NotificationKind.DeFiTransactionFailed,
  NotificationKind.SpentApproved, // NOTE: not sure if needed
  NotificationKind.StakeCompleted,
  NotificationKind.StakingUnlocked,
  NotificationKind.Swapped, // NOTE: not sure if needed
  NotificationKind.UnstakeCompleted,
])

function notificationActionName(kind: NotificationKind) {
  return `${Actions.NotificationReceived}/${kind}`
}

function NotificationManager() {
  useSubscription(notificationsSubscription, {
    onSubscriptionData: ({ client, subscriptionData }) => {
      const notification = subscriptionData?.data?.notifications
      if (!notification) return

      console.log('notification', notification.kind)

      if (STAKES_REFETCH_NOTIFICATION_KINDS.has(notification.kind)) {
        console.log('refetching data')
        client.query({ query: stakesQuery, fetchPolicy: 'network-only' })
      }

      console.log('should trigger')
      EventBus.trigger(notificationActionName(notification.kind), notification.kind, notification)
    },
  })

  useSubscription(profileUpdatedSubscription, {
    onSubscriptionData: ({ client, subscriptionData }) => {
      const userId = subscriptionData?.data?.profileUpdated?.userId
      if (!userId) return

      client.query({ query: userQuery, variables: { id: userId }, fetchPolicy: 'network-only' })
      client.query({ query: chatUserQuery, variables: { id: userId }, fetchPolicy: 'network-only' })
    },
  })

  useEffect(() => {
    console.log('notification mount')

    return () => {
      console.log('notification unmount')
    }
  }, [])

  return null
}

// TODO: hotfix for EventBus not being able to handle multiple events of the same type
//  EventBus should be rewritten to token-like pattern
NotificationManager.onNotification = (
  kind: NotificationKind,
  callback: NotificationReceivedCallback,
) => EventBus.on(notificationActionName(kind), callback)
NotificationManager.offNotification = (kind: NotificationKind) =>
  EventBus.off(notificationActionName(kind))
// --

export default NotificationManager
