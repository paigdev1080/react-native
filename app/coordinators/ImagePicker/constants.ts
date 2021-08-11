import { Platform } from 'react-native'
import { ImagePickerResponse } from 'react-native-image-picker'
import { Permission, PERMISSIONS } from 'react-native-permissions'

import PermissionPopup from 'components/blocks/PermissionPopup'

type OnFinishCallbackRef = (result: ImagePickerResponse) => void

enum Source {
  Camera = 'Camera',
  ImageLibrary = 'ImageLibrary',
}
enum Action {
  Start = 'imagePickerCoordinator/start',
}

const PLATFORM_PERMISSIONS: Record<Source, Permission | undefined> = {
  [Source.Camera]: Platform.select({
    android: PERMISSIONS.ANDROID.CAMERA,
    ios: PERMISSIONS.IOS.CAMERA,
  }),
  [Source.ImageLibrary]: Platform.select({
    android: PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE,
    ios: PERMISSIONS.IOS.PHOTO_LIBRARY,
  }),
}

const POPUP = {
  [Source.Camera]: PermissionPopup.Type.Camera,
  [Source.ImageLibrary]: PermissionPopup.Type.ImageLibrary,
}

export { OnFinishCallbackRef, Action, PLATFORM_PERMISSIONS, POPUP, Source }
