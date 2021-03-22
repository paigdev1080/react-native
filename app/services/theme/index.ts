import { useContext } from 'react'
import { DefaultTheme, ThemeContext } from 'styled-components'

import * as styles from './styles'

export * from './helpers'
export * from './styles.types'

export const useTheme: () => DefaultTheme = () => useContext(ThemeContext)

export { styles }
