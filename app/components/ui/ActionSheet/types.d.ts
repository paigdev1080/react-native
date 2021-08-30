export type Option = {
  arrowHidden?: boolean
  iconGlyph?: number
  iconProps?: Record<string, unknown> // LOL WHAT ?
  label: string
  renderIcon?: () => JSX.Element
  style?: 'destructive' | string // FUCKING STUPIDITY !!!!!
  onPress?: () => void
}
