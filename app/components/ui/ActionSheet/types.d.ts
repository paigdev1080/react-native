export type Option = {
  style?: 'destructive'
  iconGlyph?: number
  iconProps?: Record<string, unknown>
  label: string
  onPress?: () => void
}
