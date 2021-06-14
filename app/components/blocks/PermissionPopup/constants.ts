export enum PERMISSION_TYPE {
  camera = 'camera',
  imageLibrary = 'imageLibrary',
  microphone = 'microphone',
}

export const TITLE = {
  [PERMISSION_TYPE.camera]: 'phrase.title.camera',
  [PERMISSION_TYPE.imageLibrary]: 'phrase.title.imageLibrary',
  [PERMISSION_TYPE.microphone]: 'phrase.title.microphone',
}

export const INFO = {
  [PERMISSION_TYPE.camera]: 'phrase.info.camera',
  [PERMISSION_TYPE.imageLibrary]: 'phrase.info.imageLibrary',
  [PERMISSION_TYPE.microphone]: 'phrase.info.microphone',
}

export const CONFIRM = {
  [PERMISSION_TYPE.camera]: 'button.confirm.camera',
  [PERMISSION_TYPE.imageLibrary]: 'button.confirm.imageLibrary',
  [PERMISSION_TYPE.microphone]: 'button.confirm.microphone',
}

export const DECLINE = {
  [PERMISSION_TYPE.camera]: 'button.decline.camera',
  [PERMISSION_TYPE.imageLibrary]: 'button.decline.imageLibrary',
  [PERMISSION_TYPE.microphone]: 'button.decline.microphone',
}
