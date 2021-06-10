import merge from 'lodash/merge'

import backgroundColors from './background'
import borderColors from './border'
import chatColors from './chat'
import communicationPanelColors from './communicationPanel'
import genericColors from './generic'
import headerColors from './header'
import indicatorColors from './indicator'
import listColors from './list'
import screenColors from './screen'
import settingsColors from './settings'
import socialButtonColors from './socialButton'
import statusColors from './status'
import storybookColors from './storybook'
import textColors from './text'
import titledHeaderColors from './titledHeader'
import userProfileColors from './userProfile'
import progressBarColors from './progressBar'

export default merge(
  {},
  borderColors,
  backgroundColors,
  chatColors,
  communicationPanelColors,
  genericColors,
  headerColors,
  indicatorColors,
  listColors,
  screenColors,
  settingsColors,
  socialButtonColors,
  statusColors,
  storybookColors,
  textColors,
  titledHeaderColors,
  userProfileColors,
  progressBarColors,
)
