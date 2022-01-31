import { useCallback, useEffect, useRef, useState } from 'react'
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
    AppState.addEventListener('change', handleAppStateChange)

    return () => {
      AppState.removeEventListener('change', handleAppStateChange)
    }
  }, [handleAppStateChange])
}
