import merge from 'lodash/merge'

import backgroundColors from './background'
import borderColors from './border'
import chatColors from './chat'
import communicationPanelColors from './communicationPanel'
import genericColors from './generic'
import headerColors from './header'
import indicatorColors from './indicator'
import listColors from './list'
import settingsColors from './settings'
import socialButtonColors from './socialButton'
import statusColors from './status'
import storybookColors from './storybook'
import textColors from './text'
import titledHeaderColors from './titledHeader'
import userProfileColors from './userProfile'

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
  settingsColors,
  socialButtonColors,
  statusColors,
  storybookColors,
  textColors,
  titledHeaderColors,
  userProfileColors,
)
