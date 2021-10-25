import { useSubscription } from '@apollo/client'

import chatUserQuery from 'graphql/queries/chat/user.graphql'
import stakeByPoolAndWalletQuery from 'graphql/queries/stakeByPoolAndWallet.graphql'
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

      if (STAKES_REFETCH_NOTIFICATION_KINDS.has(notification.kind)) {
        client.query({ query: stakesQuery, fetchPolicy: 'network-only' })

        if (notification.payload?.walletId && notification.payload?.pool) {
          client.query({
            query: stakeByPoolAndWalletQuery,
            variables: {
              pool: notification.payload.pool,
              walletId: notification.payload.walletId,
            },
            fetchPolicy: 'network-only',
          })
        }
      }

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
