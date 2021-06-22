const ENDPOINT = '/v1/private/uploadFile'
const HEADERS = { 'Content-Type': 'multipart/form-data' }

export default function uploader(apiCall) {
  return {
    uploadProfilePhoto(image) {
      return apiCall({
        authorizationRequired: true,
        endpoint: ENDPOINT,
        headers: HEADERS,
        method: 'POST',
        file: image,
        data: {
          type: 'profilePhoto',
        },
      })
    },
    uploadBackgroundPhoto(image) {
      return apiCall({
        authorizationRequired: true,
        endpoint: ENDPOINT,
        headers: HEADERS,
        method: 'POST',
        file: image,
        data: {
          type: 'profileBackground',
        },
      })
    },
  }
}
