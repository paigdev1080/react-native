import merge from 'lodash/merge'

import backgroundColors from './background'
import borderColors from './border'
import chatColors from './chat'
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

export default merge(
  {},
  borderColors,
  backgroundColors,
  chatColors,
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
)
