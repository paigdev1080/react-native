import 'styled-components'

type Colors = {
  background: string
  statusBarBackground: string

  textPrimary: string
  textSecondary: string
  textNeutral: string

  statusPositive: string
  statusNegative: string
  statusNeutral: string

  borderDark: string
  borderLight: string
  borderLightest: string
}

type ColorsModes = {
  __modes: Record<string, Partial<Colors>>
}

declare module 'styled-components' {
  export interface DefaultTheme {
    name: string

    colors: Merge<ColorsModes, Modes>

    typography: {
      group: {
        primary: string
        secondary: string
      }

      style: {
        primary: Record<string, string>
        secondary: Record<string, string>
      }

      separator: {
        primary: string
        secondary: string
      }
    }

    components: Record<string, any>
  }
}
