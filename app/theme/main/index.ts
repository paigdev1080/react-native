import colors from './colors'
import components from './components'
import fonts from './fonts'
import navigation from './navigation'
import screen from './screen'
import shadows from './shadows'

export default {
  name: 'Main Theme',
  dark: false,
  colors,
  fonts,
  navigation,

  // --   0  1  2  3  4   5   6   7   8   9   10  11
  space: [0, 2, 4, 8, 12, 16, 24, 32, 40, 48, 56, 64],
  // --       0   1   2   3   4   5   6
  fontSizes: [12, 14, 16, 24, 18, 20, 22],
  // --         0   1   2   3   4   5   6
  lineHeights: [16, 18, 20, 28, 22, 24, 26],
  // NOTE: More details in the reference table
  //       https://developer.mozilla.org/en-US/docs/Web/CSS/font-weight#common_weight_name_mapping
  // --         0    1    2
  fontWeights: [400, 500, 600],
  // --
  breakpoints: [320, 375, 414, 480],

  // Legacy
  components,
  screen,
  shadows,
  // --
}
