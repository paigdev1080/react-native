import { useMemo } from 'react'
import { StoreonModule } from 'storeon'
import { useStoreon } from 'storeon/react'

import Shared from 'services/shared'

export const SESSION_STATE_KEY = 'session'

interface SessionSubState {
  accessToken?: string | null
  refreshToken?: string | null
}

export interface SessionState {
  [SESSION_STATE_KEY]: SessionSubState
}

export interface SessionEvents {
  'session/set': { accessToken?: string; refreshToken?: string }
  'session/clear': undefined
}

const INITIAL_STATE: SessionSubState = {
  accessToken: null,
  refreshToken: null,
}

const sessionModule: StoreonModule<SessionState, SessionEvents> = (store) => {
  store.on('@init', () => ({
    [SESSION_STATE_KEY]: INITIAL_STATE,
  }))
  store.on('session/set', (state, payload) => ({
    [SESSION_STATE_KEY]: { accessToken: payload.accessToken, refreshToken: payload.refreshToken },
  }))
  store.on('session/clear', () => ({
    [SESSION_STATE_KEY]: INITIAL_STATE,
  }))
}

export default sessionModule

export function set(payload: SessionSubState) {
  Shared.getStore()?.dispatch?.('session/set', payload)
}

export function clear() {
  Shared.getStore()?.dispatch?.('session/clear')
}

export function selectState(): SessionSubState {
  return Shared.getStore()?.get()?.[SESSION_STATE_KEY]
}

export function selectAccessToken() {
  return selectState()?.accessToken
}

export function selectRefreshToken() {
  return selectState()?.refreshToken
}

export function selectAuthenticated() {
  return !!selectAccessToken()
}

export function useSession() {
  const { [SESSION_STATE_KEY]: state } = useStoreon(SESSION_STATE_KEY)

  const accessToken = useMemo(() => state.accessToken, [state])
  const authenticated = useMemo(() => !!state.accessToken, [state])

  return { accessToken, authenticated }
}
