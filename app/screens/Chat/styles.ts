import styled from 'styled-components/native'
import { bottom, BottomProps, left, LeftProps, right, RightProps } from 'styled-system'

type FABContainerProps = BottomProps & LeftProps & RightProps

export const FABContainer = styled.View<FABContainerProps>`
  position: absolute;

  ${bottom}
  ${left}
  ${right}
`
