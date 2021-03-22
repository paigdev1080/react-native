import merge from 'lodash/merge'

import backgroundColors from './background'
import borderColors from './border'
import genericColors from './generic'
import headerColors from './header'
import indicatorColors from './indicator'
import socialButtonColors from './socialButton'
import statusColors from './status'
import storybookColors from './storybook'
import textColors from './text'

export default merge(
  {},
  borderColors,
  backgroundColors,
  genericColors,
  headerColors,
  indicatorColors,
  socialButtonColors,
  statusColors,
  storybookColors,
  textColors,
)
