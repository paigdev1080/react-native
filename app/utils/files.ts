import { ImagePickerResponse } from 'react-native-image-picker'
import { lookup } from 'react-native-mime-types'

import { forPlatform } from 'services/picking'

function pickerResponseToFile(response: ImagePickerResponse): Files.File {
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
  pickerResponseToFile,
}
