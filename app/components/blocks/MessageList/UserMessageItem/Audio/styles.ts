import styled from 'styled-components/native'
import { padding, PaddingProps, width, WidthProps } from 'styled-system'

export const CONTENT_HEIGHT = 44

export const Container = styled.View`
  flex-direction: row;
`

export const Content = styled.View<WidthProps & PaddingProps>`
  flex-direction: row;
  width: 220px;
  height: ${CONTENT_HEIGHT}px;

  ${padding}
  ${width}
`
