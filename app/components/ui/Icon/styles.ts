import styled from 'styled-components/native'
import { LayoutProps, position, PositionProps } from 'styled-system'

import Image from 'components/ui/Image'

export type ContainerProps = LayoutProps & PositionProps

export const Container = styled(Image).attrs({
  resizeMode: Image.resizeMode.contain,
})<ContainerProps>`
  max-width: 100%;

  ${position}
`
