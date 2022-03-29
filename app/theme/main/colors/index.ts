import merge from 'lodash/merge'

import palette from '../palette'
import backgroundColors from './background'
import blockColors from './block'
import borderColors from './border'
import chatColors from './chat'
import communicationPanelColors from './communicationPanel'
import genericColors from './generic'
import headerColors from './header'
import indicatorColors from './indicator'
import input from './input'
import listColors from './list'
import messageInput from './messageInput'
import progressBarColors from './progressBar'
import screenColors from './screen'
import settingsColors from './settings'
import socialButtonColors from './socialButton'
import statusColors from './status'
import storybookColors from './storybook'
import textColors from './text'
import titledHeaderColors from './titledHeader'
import uiColors from './ui'
import userProfileColors from './userProfile'

export default merge(
  {},
  backgroundColors,
  blockColors,
  borderColors,
  chatColors,
  communicationPanelColors,
  genericColors,
  headerColors,
  indicatorColors,
  listColors,
  messageInput,
  screenColors,
  settingsColors,
  socialButtonColors,
  statusColors,
  storybookColors,
  textColors,
  titledHeaderColors,
  userProfileColors,
  uiColors,
  progressBarColors,
  input,

  { success: palette.jade },

  // Soft redesign
  {
    primary: palette.white,
    accent: palette.brandeisBlue,
    accentLight: palette.lavender,
    accentDark: palette.absoluteZero,
    text: palette.gunmetal,
    textSecondary: palette.romanSilver,
    textClue: palette.gray,
    textPlaceholder: palette.manatee,
    textContrast: palette.white,
    textDisabled: palette.philippineGray,
    background: palette.lotion,
    backgroundDisabled: palette.platinum,
    overlay: palette.cultured,
    divider: palette.antiFlashWhite,
    dividerSecondary: palette.solitude,
    success: palette.mountainMeadow,
    successLight: palette.honeydew,
    successDark: palette.green,
    error: palette.coralRed,
    errorLight: palette.linen,
    errorDark: palette.ueRed,
    warning: palette.mikadoYellow,
    warningLight: palette.cosmicLatte,
    warningDark: palette.chineseGold,
    statusBar: palette.clear,
  },
)
