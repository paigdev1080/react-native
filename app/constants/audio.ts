import { Platform } from 'react-native'
import {
  AudioEncoderAndroidType,
  AudioSourceAndroidType,
  AVEncoderAudioQualityIOSType,
  AVEncodingOption,
} from 'react-native-audio-recorder-player'
import FS from 'react-native-fs'

export const CONTENT_TYPE = 'audio/aac'

export const OUTPUT_PATH = Platform.select({
  android: `${FS.TemporaryDirectoryPath}/sound.aac`,
  ios: 'sound.aac',
  default: '',
})

export const RECORDING_CONFIG = {
  AVEncoderAudioQualityIOSType: AVEncoderAudioQualityIOSType.high,
  AVFormatIDKeyIOS: AVEncodingOption.aac,
  AVNumberOfChannelsKeyIOS: 2,
  AudioEncoderAndroid: AudioEncoderAndroidType.AAC,
  AudioSourceAndroid: AudioSourceAndroidType.MIC,
}

export const RECORDING_SAMPLE_SECONDS = 0.067
