import styled from 'styled-components/native'
import { margin, SpaceProps } from 'styled-system'

export const CancelButton = styled.TouchableOpacity<SpaceProps>`
  height: 44px;
  min-width: 150px;
  align-items: center;
  justify-content: center;

  ${margin}
`

type ConfirmButtonProps = SpaceProps & {
  title: string
}

export const ConfirmButton = styled.TouchableOpacity<ConfirmButtonProps>`
  width: 200px;

  ${margin}
`
