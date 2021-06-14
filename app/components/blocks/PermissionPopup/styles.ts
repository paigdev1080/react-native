import styled from 'styled-components/native'
import { margin, padding, PaddingProps, SpaceProps, width } from 'styled-system'

import { Button } from 'components/ui'

type ConfirmButtonProps = SpaceProps & {
  title: string
}

export const ActionButton = styled(Button)<ConfirmButtonProps>`
  height: 40px;
  border-radius: 10px;

  ${width}
  ${margin}
`

export const CloseButton = styled.TouchableOpacity.attrs({
  activeOpacity: 0.7,
})<PaddingProps>`
  align-self: flex-end;
  background-color: #a0a0a0;
  border-radius: 13px;

  ${padding}
`
