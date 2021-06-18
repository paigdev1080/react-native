export enum PermissionType {
  Camera = 'Camera',
  ImageLibrary = 'ImageLibrary',
  Microphone = 'Microphone',
}

export const TITLE = {
  [PermissionType.Camera]: 'phrase.title.camera',
  [PermissionType.ImageLibrary]: 'phrase.title.imageLibrary',
  [PermissionType.Microphone]: 'phrase.title.microphone',
}

export const INFO = {
  [PermissionType.Camera]: 'phrase.info.camera',
  [PermissionType.ImageLibrary]: 'phrase.info.imageLibrary',
  [PermissionType.Microphone]: 'phrase.info.microphone',
}

export const CONFIRM = {
  [PermissionType.Camera]: 'button.confirm.camera',
  [PermissionType.ImageLibrary]: 'button.confirm.imageLibrary',
  [PermissionType.Microphone]: 'button.confirm.microphone',
}

export const DECLINE = {
  [PermissionType.Camera]: 'button.decline.camera',
  [PermissionType.ImageLibrary]: 'button.decline.imageLibrary',
  [PermissionType.Microphone]: 'button.decline.microphone',
}
