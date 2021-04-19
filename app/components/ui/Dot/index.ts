import styled, { css } from 'styled-components/native'
import { ColorProps, margin, MarginProps, styleFn, system } from 'styled-system'

type Props = ColorProps &
  MarginProps & {
    size?: number
  }

const color = system({
  color: {
    property: 'backgroundColor',
    scale: 'colors',
  },
})

const dotSizeCss: styleFn = ({ size }) =>
  size &&
  css`
    width: ${size}px;
    height: ${size}px;
    border-radius: ${size / 2}px;
  `

const Dot = styled.View<Props>`
  flex-shrink: 0;

  ${margin}
  ${color}
  ${dotSizeCss}
`

Dot.defaultProps = {
  size: 8,
  color: 'black',
}

export default Dot
