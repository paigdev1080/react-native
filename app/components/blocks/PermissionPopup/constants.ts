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

export const CONTINUE = {
  [Type.Camera]: 'button.continue.camera',
  [Type.ImageLibrary]: 'button.continue.imageLibrary',
  [Type.Microphone]: 'button.continue.microphone',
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
