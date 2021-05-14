import { useSubscription } from '@apollo/client'

import chatUserQuery from 'graphql/queries/chat/user.graphql'
import userQuery from 'graphql/queries/user.graphql'
// import notificationsSubscription from 'graphql/subscriptions/notifications.graphql'
import profileUpdatedSubscription from 'graphql/subscriptions/profileUpdated.graphql'

function NotificationManager() {
  // useSubscription(notificationsSubscription, {
  //   onSubscriptionData: ({ client, subscriptionData }) => {},
  // })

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

export default NotificationManager
