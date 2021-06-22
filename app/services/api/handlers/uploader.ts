const ENDPOINT = '/v1/private/uploadFile'
const HEADERS = { 'Content-Type': 'multipart/form-data' }

type UploadPhotoResponse = {
  ok: boolean
  url: string
}

export default function uploader(apiCall) {
  return {
    uploadProfilePhoto(image: App.File): Promise<UploadPhotoResponse> {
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
    uploadBackgroundPhoto(image: App.File): Promise<UploadPhotoResponse> {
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
