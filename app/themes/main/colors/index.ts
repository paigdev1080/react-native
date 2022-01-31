import merge from 'lodash/merge'

import backgroundColors from './background'
import blockColors from './block'
import borderColors from './border'
import chatColors from './chat'
import communicationPanelColors from './communicationPanel'
import genericColors from './generic'
import headerColors from './header'
import indicatorColors from './indicator'
import input from './input'
import messageInput from './messageInput'
import listColors from './list'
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
)
