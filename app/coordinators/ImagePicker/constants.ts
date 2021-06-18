import { Platform } from 'react-native'
import { PERMISSIONS } from 'react-native-permissions'

import PermissionPopup from '../../components/blocks/PermissionPopup'

type OnFinishCallbackRef = (result: boolean) => void
type PermissionsValues =
  | typeof PERMISSIONS.ANDROID[keyof typeof PERMISSIONS.ANDROID]
  | typeof PERMISSIONS.IOS[keyof typeof PERMISSIONS.IOS]

enum Source {
  Camera = 'Camera',
  ImageLibrary = 'ImageLibrary',
}
enum Action {
  Start = 'imagePickerCoordinator/start',
}

const PLATFORM_PERMISSIONS: Record<Source, PermissionsValues | undefined> = {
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
  [Source.Camera]: PermissionPopup.PermissionType.Camera,
  [Source.ImageLibrary]: PermissionPopup.PermissionType.ImageLibrary,
}

export { OnFinishCallbackRef, Action, PLATFORM_PERMISSIONS, POPUP, Source }
