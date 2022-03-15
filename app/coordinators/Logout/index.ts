import { useCallback, useEffect, useRef } from 'react'
import { Alert } from 'react-native'

import isFunction from 'lodash/isFunction'

import EventBus from 'services/eventBus'
import { useScopedI18n } from 'services/i18n'
import Shared from 'services/shared'
import { clear } from 'services/store/session'
import { useTheme } from 'services/store/ui'
import { useWalletConnect } from 'services/walletconnect'

import { ThemeID } from 'theme'

let INSTANCES_COUNT = 0
const ACTION_HASH = {
  START: 'logoutCoordinator/start',
}

function LogoutCoordinator() {
  const callbackRef = useRef<any>(null)

  const s = useScopedI18n('coordinator.logout')
  const { disconnect } = useWalletConnect()
  const { setThemeId } = useTheme()

  const reset = useCallback(() => {
    callbackRef.current = null
  }, [])

  const logout = useCallback(() => {
    clear()
    disconnect()
    setThemeId(ThemeID.Main)
    Shared.getClient().clearStore()

    if (isFunction(callbackRef.current)) {
      callbackRef.current?.()
    }
  }, [disconnect, setThemeId])

  const start = useCallback(
    (callbackFn) => {
      callbackRef.current = callbackFn

      Alert.alert(
        s('phrase.title'),
        s('phrase.message'),
        [
          {
            text: s('button.cancel'),
            onPress: reset,
            style: 'cancel',
          },
          {
            text: s('button.ok'),
            onPress: logout,
            style: 'destructive',
          },
        ],
        { cancelable: false },
      )
    },
    [logout, reset, s],
  )

  useEffect(() => {
    if (INSTANCES_COUNT > 0) {
      throw new Error('Only one instance of LogoutCoordinator may be mounted')
    }

    INSTANCES_COUNT += 1

    return () => {
      INSTANCES_COUNT -= 1
    }
  }, [])

  useEffect(() => {
    EventBus.on(ACTION_HASH.START, start)

    return () => {
      EventBus.off(ACTION_HASH.START)
    }
  }, [start])

  return null
}

LogoutCoordinator.start = (onFinish?: () => void) => EventBus.trigger(ACTION_HASH.START, onFinish)

export default LogoutCoordinator
