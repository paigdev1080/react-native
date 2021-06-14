export enum PermissionType {
  camera = 'camera',
  imageLibrary = 'imageLibrary',
  microphone = 'microphone',
}

export const TITLE = {
  [PermissionType.camera]: 'phrase.title.camera',
  [PermissionType.imageLibrary]: 'phrase.title.imageLibrary',
  [PermissionType.microphone]: 'phrase.title.microphone',
}

export const INFO = {
  [PermissionType.camera]: 'phrase.info.camera',
  [PermissionType.imageLibrary]: 'phrase.info.imageLibrary',
  [PermissionType.microphone]: 'phrase.info.microphone',
}

export const CONFIRM = {
  [PermissionType.camera]: 'button.confirm.camera',
  [PermissionType.imageLibrary]: 'button.confirm.imageLibrary',
  [PermissionType.microphone]: 'button.confirm.microphone',
}

export const DECLINE = {
  [PermissionType.camera]: 'button.decline.camera',
  [PermissionType.imageLibrary]: 'button.decline.imageLibrary',
  [PermissionType.microphone]: 'button.decline.microphone',
}
