import { useCallback, useEffect, useRef } from 'react'
import { AppState } from 'react-native'

export default function useAppBecomeActive(callback?: () => void) {
  const appState = useRef(AppState.currentState)

  const handleAppStateChange = useCallback(
    (nextAppState) => {
      if (appState.current?.match(/inactive|background/) && nextAppState === 'active') {
        callback?.()
      }

      appState.current = nextAppState
    },
    [callback],
  )

  useEffect(() => {
    const subscription = AppState.addEventListener('change', handleAppStateChange)

    return () => {
      subscription.remove()
    }
  }, [handleAppStateChange])
}
