export default function auth(apiCall) {
  return {
    refreshToken({ refreshToken }) {
      return apiCall({
        endpoint: `/v1/auth/refresh-token?refreshToken=${refreshToken}`,
        method: 'GET',
      })
    },
  }
}
