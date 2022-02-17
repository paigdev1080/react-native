import merge from 'lodash/merge'

import palette from '../palette'
import backgroundColors from './background'
import chatColors from './chat'
import communicationPanelColors from './communicationPanel'
import genericColors from './generic'
import headerColors from './header'
import listColors from './list'
import screenColors from './screen'
import settingsColors from './settings'
import socialButtonColors from './socialButton'
import storybookColors from './storybook'
import textColors from './text'
import titledHeaderColors from './titledHeader'

export default merge(
  {},
  backgroundColors,
  chatColors,
  communicationPanelColors,
  genericColors,
  headerColors,
  listColors,
  screenColors,
  settingsColors,
  socialButtonColors,
  storybookColors,
  textColors,
  titledHeaderColors,

  { success: palette.jade, textContrast: palette.white },

  // Soft redesign
  {
    primary: palette.yankeesBlue,
    primaryLight: palette.independence,
    primaryDark: palette.richBlack,
    accent: palette.brandeisBlue,
    accentLight: palette.yankeesBlue2,
    accentDark: palette.absoluteZero,
    text: palette.white,
    textSecondary: palette.auroMetalSaurus,
    textClue: palette.blackCoral,
    textPlaceholder: palette.auroMetalSaurus2,
    textContrast: palette.white,
    textDisabled: palette.quickSilver,
    overlay: palette.darkGunmetal2,
    divider: palette.outerSpace,
    background: palette.darkGunmetal,
    backgroundDisabled: palette.gainsBoro,
    success: palette.mountainMeadow,
    successLight: palette.mediumJungleGreen,
    successDark: palette.green,
    error: palette.coralRed,
    errorLight: palette.raisinBlack,
    errorDark: palette.ueRed,
    warning: palette.mikadoYellow,
    warningLight: palette.pineTree,
    warningDark: palette.chineseGold,
  },
)
