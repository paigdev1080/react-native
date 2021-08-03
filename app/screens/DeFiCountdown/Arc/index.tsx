import React, { useEffect, useMemo, useState } from 'react'
import { pick } from '@styled-system/props'
import { Rect, Svg } from 'react-native-svg'

import { Container } from './styles'

type Props = {
  colorShift?: number
  flip?: boolean
  width?: number
}

const VIEW_BOX = {
  WIDTH: 375,
  HEIGHT: 132,
}
const ASPECT_RATIO = VIEW_BOX.WIDTH / VIEW_BOX.HEIGHT
const COLORS = [
  '#E6E6E6',
  '#A7E496',
  '#E6E6E6',
  '#0073F7',
  '#E6E6E6',
  '#FD7577',
  '#E6E6E6',
  '#A7E496',
]

// TODO: implement color shift
function DeFiCountdownScreenArc({ colorShift, flip, width, ...rest }: Props) {
  const [colors] = useState(COLORS)
  const height = useMemo(() => (width ?? 0) / ASPECT_RATIO, [width])

  // useEffect(() => {
  //   setColors((prevColors) => {
  //     const [first, ...restColors] = prevColors
  //     return [...restColors, first]
  //   })
  // }, [colorShift])

  return (
    <Container {...pick(rest)} flip={flip}>
      <Svg height={height} viewBox={`0 0 ${VIEW_BOX.WIDTH} ${VIEW_BOX.HEIGHT}`} width={width}>
        <Rect
          fill={colors[0]}
          height="27.1703"
          rx="4.52838"
          transform="rotate(45 4.21289 0.000488281)"
          width="9.05676"
          x="4.21289"
          y="0.000488281"
        />
        <Rect
          fill={colors[1]}
          height="27.1703"
          rx="4.52838"
          transform="rotate(30 52.7549 55.4736)"
          width="9.05676"
          x="52.7549"
          y="55.4736"
        />
        <Rect
          fill={colors[2]}
          height="27.1703"
          rx="4.52838"
          transform="rotate(15 118.084 92.8325)"
          width="9.05676"
          x="118.084"
          y="92.8325"
        />
        <Rect fill={colors[3]} height="27" rx="4" width="8" x="184" y="104.72" />
        <Rect
          fill={colors[4]}
          height="27.1703"
          rx="4.52838"
          transform="rotate(-15 249.167 95.1768)"
          width="9.05676"
          x="249.167"
          y="95.1768"
        />
        <Rect
          fill={colors[5]}
          height="27.1703"
          rx="4.52838"
          transform="rotate(-30 315.401 60.0015)"
          width="9.05676"
          x="315.401"
          y="60.0015"
        />
        <Rect
          fill={colors[6]}
          height="27.1703"
          rx="4.52838"
          transform="rotate(-45 365.384 6.4043)"
          width="9.05676"
          x="365.384"
          y="6.4043"
        />
      </Svg>
    </Container>
  )
}

export default DeFiCountdownScreenArc
