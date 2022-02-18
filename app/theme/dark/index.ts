import merge from 'lodash/merge'

import MainTheme from 'theme/main'

import colors from './colors'
import components from './components'

export default merge({}, MainTheme, {
  name: 'Dark Theme',
  dark: true,
  colors,

  // Legacy
  components,
  // --
})
