import { galleryPermissionIcon, microphonePermissionIcon } from 'assets/images'

export enum Type {
  Camera = 'Camera',
  ImageLibrary = 'ImageLibrary',
  Microphone = 'Microphone',
}

export const TITLE = {
  [Type.Camera]: 'phrase.title.camera',
  [Type.ImageLibrary]: 'phrase.title.imageLibrary',
  [Type.Microphone]: 'phrase.title.microphone',
}

export const INFO = {
  [Type.Camera]: 'phrase.info.camera',
  [Type.ImageLibrary]: 'phrase.info.imageLibrary',
  [Type.Microphone]: 'phrase.info.microphone',
}

export const CONFIRM = {
  [Type.Camera]: 'button.confirm.camera',
  [Type.ImageLibrary]: 'button.confirm.imageLibrary',
  [Type.Microphone]: 'button.confirm.microphone',
}

export const DECLINE = {
  [Type.Camera]: 'button.decline.camera',
  [Type.ImageLibrary]: 'button.decline.imageLibrary',
  [Type.Microphone]: 'button.decline.microphone',
}

export const ICON = {
  [Type.Camera]: { glyph: galleryPermissionIcon, size: 33 },
  [Type.ImageLibrary]: { glyph: galleryPermissionIcon, size: 33 },
  [Type.Microphone]: {
    glyph: microphonePermissionIcon,
    width: 22,
    height: 33,
    tintColor: 'background',
  },
}
