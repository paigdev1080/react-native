import React, { useMemo } from 'react'
import { pick } from '@styled-system/props'
import { Line, Svg } from 'react-native-svg'
import { MarginProps } from 'styled-system'

import { getColor, useTheme } from 'services/theme'

import { Column } from 'components/ui'

type Props = MarginProps & {
  color?: string
}

function DashedLine({ color, ...rest }: Props) {
  const theme = useTheme()
  const strokeColor = useMemo(
    () => getColor(color ?? 'genericControlSecondary')({ theme }),
    [color, theme],
  )

  return (
    <Column {...pick(rest)}>
      <Svg height="1" width="100%">
        <Line
          stroke={strokeColor}
          strokeDasharray="5"
          strokeWidth="1"
          x1="0"
          x2="100%"
          y1="0.5"
          y2="0.5"
        />
      </Svg>
    </Column>
  )
}

export default DashedLine
