import { useEffect } from 'react'
import OneSignal, { OSNotification } from 'react-native-onesignal'

import ServicesConfig from 'config/services'

import { invokeForPlatform } from 'services/picking'

type Options = {
  userId?: string
  onNotification?: (notification: OSNotification) => void
}

function useOneSignal({ userId, onNotification }: Options = {}) {
  useEffect(() => {
    OneSignal.setAppId(ServicesConfig.oneSignal.appId)
    OneSignal.setLogLevel(6, 0)
    OneSignal.setRequiresUserPrivacyConsent(false)

    invokeForPlatform({
      ios: () => {
        OneSignal.promptForPushNotificationsWithUserResponse(() => {
          // console.log('Prompt response:', response)
        })
      },
    })
  }, [])

  useEffect(() => {
    OneSignal.setNotificationOpenedHandler(({ notification }) => {
      onNotification?.(notification)
    })
  }, [onNotification])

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
