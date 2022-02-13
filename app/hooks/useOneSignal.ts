import { useEffect } from 'react'
import OneSignal, { OSNotification } from 'react-native-onesignal'

import noop from 'lodash/noop'

import ServicesConfig from 'config/services'

import { invokeForPlatform } from 'services/picking'

type Options = {
  userId?: string
  onNotificationOpen?: (notification: OSNotification) => void
}

function useOneSignal({ userId, onNotificationOpen }: Options = {}) {
  useEffect(() => {
    OneSignal.setAppId(ServicesConfig.oneSignal.appId)
    OneSignal.setLogLevel(6, 0)
    OneSignal.setRequiresUserPrivacyConsent(false)

    invokeForPlatform({
      ios: () => {
        OneSignal.promptForPushNotificationsWithUserResponse(noop)
      },
    })
  }, [])

  useEffect(() => {
    OneSignal.setNotificationOpenedHandler(({ notification }) => {
      onNotificationOpen?.(notification)
    })
  }, [onNotificationOpen])

  useEffect(() => {
    const unsubscribe = () => {
      OneSignal.removeExternalUserId()
      OneSignal.disablePush(true)
    }

    if (userId) {
      OneSignal.setExternalUserId(userId)
      OneSignal.disablePush(false)
    } else {
      unsubscribe()
    }

    return unsubscribe
  }, [userId])

  return null
}

export default useOneSignal
