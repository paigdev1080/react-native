import styled from 'styled-components/native'
import { LayoutProps } from 'styled-system'

import Image from 'components/ui/Image'

export type ContainerProps = LayoutProps

export const Container = styled(Image).attrs({
  resizeMode: Image.resizeMode.contain,
})<ContainerProps>`
  max-width: 100%;
`
