import React, { useMemo } from 'react'
import { Line, Svg } from 'react-native-svg'

import { getColor, useTheme } from 'services/theme'

import { Column } from 'components/ui'

function DashedLine() {
  const theme = useTheme()
  const strokeColor = useMemo(() => getColor('background')({ theme }), [theme])

  return (
    <Column>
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
