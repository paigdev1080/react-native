import { useCallback } from 'react'
import { StoreonModule } from 'storeon'
import { useStoreon } from 'storeon/react'

import { compare, hash } from 'services/cryptography'

export const USER_INFO_STATE_KEY = 'user_info'

interface UserInfoState {
  [USER_INFO_STATE_KEY]: UserInfoValues
}

interface UserInfoValues {
  pinDigest?: string
}

interface UserInfoEvents {
  'userInfo/set': Partial<UserInfoValues>
  'userInfo/clear': undefined
}

const INITIAL_STATE: UserInfoValues = {
  pinDigest: undefined,
}

const userInfoModule: StoreonModule<UserInfoState, UserInfoEvents> = (store) => {
  store.on('@init', () => ({ [USER_INFO_STATE_KEY]: INITIAL_STATE }))
  store.on('userInfo/set', (state, payload) => ({
    [USER_INFO_STATE_KEY]: { ...(state?.[USER_INFO_STATE_KEY] || INITIAL_STATE), ...payload },
  }))
  store.on('userInfo/clear', () => ({
    [USER_INFO_STATE_KEY]: INITIAL_STATE,
  }))
}

function useUserInfo() {
  const { [USER_INFO_STATE_KEY]: data, dispatch } = useStoreon<UserInfoState, UserInfoEvents>(
    USER_INFO_STATE_KEY,
  )

  const savePIN = useCallback(
    async (pin) => {
      const pinDigest = await hash(pin)
      dispatch('userInfo/set', { pinDigest })
    },
    [dispatch],
  )

  const checkPIN = useCallback(
    async (pin) => {
      if (!data?.pinDigest) return false

      return compare(pin, data.pinDigest)
    },
    [data],
  )

  const clearPIN = useCallback(() => {
    dispatch('userInfo/set', { pinDigest: undefined })
  }, [dispatch])

  return { clearPIN, checkPIN, savePIN, pinSaved: !!data?.pinDigest }
}

export default userInfoModule
export { useUserInfo, UserInfoState, UserInfoEvents }
