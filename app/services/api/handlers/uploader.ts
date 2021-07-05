const ENDPOINT = '/v1/private/uploadFile'
const HEADERS = { 'Content-Type': 'multipart/form-data' }

type UploadPhotoResponse = {
  ok: boolean
  url: string
}

export enum UploadPhotoType {
  ProfilePhoto = 'profilePhoto',
  ChannelBackground = 'channelBackground',
  ProfileBackground = 'profileBackground',
}

export default function uploader(apiCall) {
  return {
    uploadPhoto({
      image,
      type,
      entityId,
    }: {
      image: App.File | null
      type: UploadPhotoType
      entityId?: string
    }): Promise<UploadPhotoResponse> {
      return apiCall({
        authorizationRequired: true,
        endpoint: ENDPOINT,
        headers: HEADERS,
        method: 'POST',
        file: image,
        data: {
          type,
          entityId,
        },
      })
    },
  }
}
