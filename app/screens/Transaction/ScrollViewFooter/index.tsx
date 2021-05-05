import React, { useMemo } from 'react'
import { Defs, Pattern, Polygon, Rect, Svg } from 'react-native-svg'

import { getColor, useTheme } from 'services/theme'

import { Column } from 'components/ui'

const TRIANGLE_WIDTH = 20
const TRIANGLE_HEIGHT = 7

function TransactionScreenScrollViewFooter() {
  const theme = useTheme()
  const fillColor = useMemo(() => getColor('background')({ theme }), [theme])

  return (
    <Column height={`${TRIANGLE_HEIGHT}px`}>
      <Svg height="100%" width="100%">
        <Defs>
          <Pattern id="triangles" patternUnits="userSpaceOnUse" width={TRIANGLE_WIDTH}>
            <Polygon
              fill={fillColor}
              points={`0,0 ${TRIANGLE_WIDTH},0 ${TRIANGLE_WIDTH / 2},${TRIANGLE_HEIGHT}`}
            />
          </Pattern>
        </Defs>
        <Rect fill="url(#triangles)" height={TRIANGLE_HEIGHT} width="100%" />
      </Svg>
    </Column>
  )
}

export default TransactionScreenScrollViewFooter
