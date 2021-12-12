import React, { useCallback, useMemo, useState } from 'react'
import { Area, Chart, Line, Tooltip, VerticalAxis } from 'react-native-responsive-linechart'

import { getColor, useTheme } from 'services/theme'

import { Column, Text } from 'components/ui'

import IntervalSelection from './IntervalSelection'
import { Interval, useChartData } from './utils'

type Props = {
  wallet?: Api.Wallet
}

const InitialChartLayout = {
  width: 0,
  height: 0,
}

function WalletInfoScreenChart({ wallet }: Props) {
  const [chartContainerLayout, setChartContainerLayout] = useState(InitialChartLayout)
  const [interval, setInterval] = useState(Interval.oneHour)

  const theme = useTheme()
  const colors = useMemo(
    () => ({
      areaGradient: getColor('screen.walletInfo.chart.areaGradient')({ theme }),
      background: getColor('background')({ theme }),
      label: getColor('screen.walletInfo.chart.label')({ theme }),
      stroke: getColor('screen.walletInfo.chart.stroke')({ theme }),
    }),
    [theme],
  )

  const handleChartContainerLayout = useCallback(({ nativeEvent }) => {
    setChartContainerLayout({
      width: nativeEvent?.layout?.width ?? 0,
      height: nativeEvent?.layout?.height ?? 0,
    })
  }, [])

  const { data: chartData, dataLoaded: chartDataLoaded, loading: chartDataLoading } = useChartData(
    interval,
    wallet,
  )

  if (!chartDataLoaded) {
    return null
  }

  if (!chartData) {
    return (
      <Column height={200} alignCenter justifyCenter>
        <Text fontSize={2} semiBold>
          No transactions
        </Text>
        <Text color="textSecondary" mt={2}>
          We&apos;ll display your transactions chart here
        </Text>
      </Column>
    )
  }

  return (
    <Column stretch>
      <IntervalSelection mt={3} px={5} value={interval} onChange={setInterval} />
      <Column mt={8} stretch onLayout={handleChartContainerLayout}>
        {!!chartData && (
          <Chart
            data={chartData.data}
            style={{ height: chartContainerLayout.height, width: chartContainerLayout.width }}
            xDomain={chartData.xDomain}
            yDomain={chartData.yDomain}
          >
            <Area
              theme={{
                gradient: {
                  from: { color: colors.areaGradient },
                  to: { color: colors.areaGradient, opacity: 0 },
                },
              }}
            />
            <Line
              theme={{ stroke: { color: colors.stroke, width: 1 } }}
              tooltipComponent={<Tooltip />}
            />
            <VerticalAxis
              theme={{
                axis: {
                  visible: false,
                },
                grid: {
                  visible: false,
                },
                labels: {
                  visible: true,
                  label: {
                    color: colors.label,
                    fontSize: 12,
                    fontWeight: 300,
                    fontFamily: 'Inter', // TODO: temp
                    dx: chartContainerLayout.width - 18,
                    dy: 0,
                    textAnchor: 'end',
                  },
                  formatter: (value: number) => value.toFixed(2),
                },
                ticks: {
                  visible: false,
                },
              }}
              tickCount={5}
            />
          </Chart>
        )}
      </Column>
      <Column height={120} />
    </Column>
  )
}

WalletInfoScreenChart.defaultProps = {
  wallet: undefined,
}

export default WalletInfoScreenChart
