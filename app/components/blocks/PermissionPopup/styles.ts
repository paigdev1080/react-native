import styled from 'styled-components/native'
import { margin, MarginProps } from 'styled-system'

import { Button } from 'components/ui'

type ActionButtonProps = {
  title: string
}

export const ActionButton = styled(Button)<ActionButtonProps>`
  height: 36px;
  border-radius: 10px;
`

export const CircleContainer = styled.View<MarginProps>`
  align-items: center;
  width: 89px;
  height: 89px;

  ${margin}
`
