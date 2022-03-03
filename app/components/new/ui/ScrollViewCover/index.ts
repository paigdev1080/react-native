import styled from 'styled-components/native'
import { BackgroundColorProps, color } from 'styled-system'

type Props = BackgroundColorProps

const ScrollViewCover = styled.View<Props>`
  position: absolute;
  height: 9999px;
  left: 0;
  right: 0;
  top: -9999px;

  ${color}
`

ScrollViewCover.defaultProps = {
  backgroundColor: 'primary',
}

export default ScrollViewCover
