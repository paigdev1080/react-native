export type OptionId = number | string

export interface Option {
  id: OptionId
  destructive?: boolean
  title: string
}
