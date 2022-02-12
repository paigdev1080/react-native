import { themeGet } from '@styled-system/theme-get'
import styled from 'styled-components/native'
import { margin, MarginProps } from 'styled-system'

type ItemSeparatorProps = MarginProps

export const ItemSeparator = styled.View<ItemSeparatorProps>`
  height: 1px;
  background-color: ${themeGet('colors.list.separator.bg')};

  ${margin}
`
