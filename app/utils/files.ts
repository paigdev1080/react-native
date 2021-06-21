import { ImagePickerResponse } from 'react-native-image-picker'
import { lookup } from 'react-native-mime-types'

import { forPlatform } from 'services/picking'

function extension(name: string) {
  return name.split('.')?.pop()
}

function filename(url: string) {
  return url.split('/')?.pop()?.split('?')?.[0]
}

function pickerResponseToFile(response: ImagePickerResponse): App.File {
  const name = response.fileName || response.uri?.split('/').pop()
  const type = response.type || lookup(name)

  return {
    name,
    type,
    uri: forPlatform({
      ios: response.uri?.replace('file://', ''),
      android: response.uri,
    }),
  }
}

export default {
  extension,
  filename,
  pickerResponseToFile,
}
