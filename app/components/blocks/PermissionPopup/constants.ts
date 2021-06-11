import { bellIcon } from 'assets/images'

export enum TYPE_HASH {
  CAMERA = 'camera',
  IMAGE_LIBRARY = 'imageLibrary',
  MICROPHONE = 'microphone',
}

export const IMAGE_HASH = {
  [TYPE_HASH.CAMERA]: {
    source: bellIcon,
    width: 232,
    height: 190,
  },
  [TYPE_HASH.IMAGE_LIBRARY]: {
    // TODO: use correct image here when it's ready
    source: bellIcon,
    width: 232,
    height: 190,
  },
  [TYPE_HASH.MICROPHONE]: {
    source: bellIcon,
    width: 206,
    height: 224,
  },
}

export const TITLE_HASH = {
  [TYPE_HASH.CAMERA]: 'phrase.title.camera',
  [TYPE_HASH.IMAGE_LIBRARY]: 'phrase.title.imageLibrary',
  [TYPE_HASH.MICROPHONE]: 'phrase.title.microphone',
}

export const INFO_HASH = {
  [TYPE_HASH.CAMERA]: 'phrase.info.camera',
  [TYPE_HASH.IMAGE_LIBRARY]: 'phrase.info.imageLibrary',
  [TYPE_HASH.MICROPHONE]: 'phrase.info.microphone',
}

export const CONFIRM_HASH = {
  [TYPE_HASH.CAMERA]: 'button.confirm.camera',
  [TYPE_HASH.IMAGE_LIBRARY]: 'button.confirm.imageLibrary',
  [TYPE_HASH.MICROPHONE]: 'button.confirm.microphone',
}
