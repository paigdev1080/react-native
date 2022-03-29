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

  { success: palette.jade },

  // Soft redesign
  {
    primary: palette.yankeesBlue,
    accent: palette.brandeisBlue,
    accentLight: palette.yankeesBlue2,
    accentDark: palette.absoluteZero,
    text: palette.white,
    textSecondary: palette.cadetGrey,
    textClue: palette.auroMetalSaurus,
    textPlaceholder: palette.manatee,
    textContrast: palette.white,
    textDisabled: palette.quickSilver,
    background: palette.darkGunmetal,
    backgroundDisabled: palette.gainsBoro,
    overlay: palette.yankeesBlue3,
    divider: palette.darkGunmetal2,
    dividerSecondary: palette.bluewood,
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
