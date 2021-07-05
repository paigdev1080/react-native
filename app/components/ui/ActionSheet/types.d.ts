export type Option = {
  style?: 'destructive' | string // FUCKING STUPIDITY !!!!!
  iconGlyph?: number
  iconProps?: Record<string, unknown> // LOL WHAT ?
  label: string
  onPress?: () => void
}
