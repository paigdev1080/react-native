import { TokenRefreshLink } from 'apollo-link-token-refresh'
import jwtDecode, { JwtPayload } from 'jwt-decode'

import identity from 'lodash/identity'

import Shared from 'services/shared'
import { clear, selectAccessToken, selectRefreshToken, set } from 'services/store/session'

const THRESHOLD = 90 // NOTE: Invalidate 90 seconds before expiration

export default new TokenRefreshLink({
  accessTokenField: 'refreshed',

  isTokenValidOrUndefined: () => {
    const token = selectAccessToken()

    if (!token) {
      return true
    }

    try {
      const { exp } = jwtDecode<JwtPayload>(token)

      if (exp) {
        return Date.now() < (exp - THRESHOLD) * 1000
      }

      return false
    } catch (err) {
      return false
    }
  },

  fetchAccessToken: () => {
    const api = Shared.getApi()
    const refreshToken = selectRefreshToken()

    return api.auth.refreshToken({ refreshToken })
  },

  handleFetch: (accessToken) => {
    set({ accessToken })
  },

  handleResponse: identity,

  handleError: (e) => {
    console.log('refresh error', e)
    // showInfo({
    //   title: t('common.toastMessage.sessionExpired.title'),
    //   message: t('common.toastMessage.sessionExpired.message'),
    // })

    clear()
  },
}) as any
