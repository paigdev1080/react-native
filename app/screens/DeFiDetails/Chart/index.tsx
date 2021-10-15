import React, { useMemo } from 'react'
import { useQuery } from '@apollo/client'
import { pick } from '@styled-system/props'
import { LineChart } from 'react-native-chart-kit'
import { MarginProps } from 'styled-system'

import stakeStatisticsQuery from 'graphql/queries/stakeStatistics.graphql'

import { StakingPool, Timeframe } from 'constants/enums'

import { getColor, useTheme } from 'services/theme'

import { Column } from 'components/ui'

type Props = MarginProps & {
  color?: string
  walletId?: string
}

function Chart({ color, walletId, ...rest }: Props) {
  const { data } = useQuery(stakeStatisticsQuery, {
    variables: { walletId, pool: StakingPool.AutoCAKE, timeframe: Timeframe.Week },
    skip: !walletId,
  })

  const theme = useTheme()

  const chartData = useMemo(() => {
    const statistics: any[] = data?.stakeStatistics
    if (!statistics?.length) return undefined

    return {
      labels: [],
      datasets: [
        {
          data: statistics.map((stat) => stat.staked).reverse(),
        },
      ],
    }
  }, [data])

  const chartConfig = useMemo(() => {
    const chartColor = getColor(color ?? 'genericPrimaryActive')({ theme })

    return {
      strokeWidth: 2,
      propsForBackgroundLines: {
        strokeWidth: 0,
      },
      fillShadowGradientOpacity: 0,
      backgroundGradientFromOpacity: 0,
      backgroundGradientToOpacity: 0,
      color: () => chartColor,
      labelColor: (opacity = 0) => `rgba(255, 255, 255, ${opacity})`,
      propsForDots: {
        r: '0',
      },
    }
  }, [color, theme])

  return (
    <Column {...pick(rest)} alignCenter justifyCenter>
      {!!chartData && (
        <LineChart
          chartConfig={chartConfig}
          data={chartData}
          height={70}
          width={160}
          yLabelsOffset={30}
        />
      )}
    </Column>
  )
}

export default Chart
