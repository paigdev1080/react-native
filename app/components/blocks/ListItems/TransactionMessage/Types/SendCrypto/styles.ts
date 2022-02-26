import { themeGet } from '@styled-system/theme-get'
import styled from 'styled-components/native'
import { padding, PaddingProps } from 'styled-system'

type InnerProps = PaddingProps

export const Inner = styled.View<InnerProps>`
  background-color: ${themeGet('colors.primary')};
  border-radius: ${themeGet('space.3')}px;

  ${padding}
`

export const Operation = styled.View`
  background-color: ${themeGet('colors.warning')};
  border-radius: ${themeGet('space.2')}px;
  align-items: center;
  justify-content: center;
  width: 17px;
  aspect-ratio: 1;
  margin-right: ${themeGet('space.3')}px;
`

export const CurrencyContainer = styled.View`
  width: 17px;
  aspect-ratio: 1;
  margin-right: ${themeGet('space.3')}px;
`
