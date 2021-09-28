import React, { useMemo } from 'react'
import { pick } from '@styled-system/props'
import { LineChart } from 'react-native-chart-kit'
import { MarginProps } from 'styled-system'

import { getColor, useTheme } from 'services/theme'

import { Column } from 'components/ui'

type Props = MarginProps & {
  color?: string
}

const data = {
  labels: [],
  datasets: [
    {
      data: [
        Math.random() * 100,
        Math.random() * 100,
        Math.random() * 100,
        Math.random() * 100,
        Math.random() * 100,
        Math.random() * 100,
        Math.random() * 100,
        Math.random() * 100,
        Math.random() * 100,
        Math.random() * 100,
        Math.random() * 100,
        Math.random() * 100,
        Math.random() * 100,
        Math.random() * 100,
      ],
    },
  ],
}

function Chart({ color, ...rest }: Props) {
  const theme = useTheme()
  const chartColor = useMemo(() => getColor(color ?? 'genericPrimaryActive')({ theme }), [
    color,
    theme,
  ])

  const chartConfig = {
    strokeWidth: 2,
    propsForBackgroundLines: {
      strokeWidth: 0,
    },
    fillShadowGradientOpacity: 0,
    backgroundGradientFromOpacity: 0,
    backgroundGradientToOpacity: 0,
    color: (opacity = 1) => chartColor,
    labelColor: (opacity = 0) => `rgba(255, 255, 255, ${opacity})`,
    propsForDots: {
      r: '0',
    },
  }

  return (
    <Column {...pick(rest)} mt={-4} alignCenter justifyCenter>
      <LineChart chartConfig={chartConfig} data={data} height={70} width={160} yLabelsOffset={30} />
    </Column>
  )
}

export default Chart
