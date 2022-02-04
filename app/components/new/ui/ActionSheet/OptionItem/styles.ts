import themeGet from '@styled-system/theme-get'
import styled, { css } from 'styled-components/native'
import { styleFn } from 'styled-system'

import Text from 'components/ui/Text'

export const Container = styled.TouchableOpacity`
  flex-direction: row;
  height: 38px;
  align-items: center;
`

type TitleProps = {
  destructive?: boolean
}

const titleDestructiveCss: styleFn = ({ destructive }: TitleProps) =>
  destructive &&
  css`
    color: ${themeGet('statusNegative')};
  `

export const Title = styled(Text)<TitleProps>`
  ${titleDestructiveCss}
`
