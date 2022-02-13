import styled from 'styled-components/native'
import { opacity, OpacityProps } from 'styled-system'

export const Container = styled.View<OpacityProps>`
  height: 100%;

  ${opacity}
`
export const HeaderCancelButton = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  justify-content: flex-end;
  min-width: 50px;
  height: 44px;
`
