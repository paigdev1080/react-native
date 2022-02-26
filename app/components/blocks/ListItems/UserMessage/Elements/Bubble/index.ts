import { TouchableOpacityProps } from 'react-native'
import { themeGet } from '@styled-system/theme-get'
import styled, { css } from 'styled-components/native'
import { padding, PaddingProps, styleFn } from 'styled-system'

type BubbleProps = PaddingProps &
  TouchableOpacityProps & {
    incoming?: boolean
    stretch?: boolean
  }

const bubbleIncomingCss: styleFn = ({ incoming }: BubbleProps) =>
  incoming &&
  css`
    background-color: ${themeGet('colors.accentLight')};
    border-bottom-right-radius: ${themeGet('space.3')}px;
    border-bottom-left-radius: 0;
  `

const bubbleStretchCss: styleFn = ({ stretch }: BubbleProps) =>
  stretch &&
  css`
    width: 100%;
  `

const Bubble = styled.TouchableOpacity.attrs({
  activeOpacity: 0.7,
})<BubbleProps>`
  flex-shrink: 1;
  min-height: 33px;
  border-radius: ${themeGet('space.3')}px;
  border-bottom-right-radius: 0;
  background-color: ${themeGet('colors.accent')};

  ${padding}

  ${bubbleIncomingCss}
  ${bubbleStretchCss}
`

export default Bubble
