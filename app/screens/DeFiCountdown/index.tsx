import React, { useCallback, useEffect, useState } from 'react'
import { StackScreenProps } from '@react-navigation/stack'
import { DateTime } from 'luxon'
import numeral from 'numeral'

import { Column, Row, ScrollView, Text } from 'components/ui'

import Arc from './Arc'
import { Cell, Separator } from './styles'

type Props = StackScreenProps<Record<string, any | undefined>, string>
type CountdownValues = {
  days: number
  hours: number
  minutes: number
  seconds: number
  shift: number
}

const DE_FI_RELEASE_DATE = DateTime.fromObject({
  year: 2021,
  month: 8,
  day: 31,
  hour: 18,
  zone: 'UTC',
})
const TIMER_INTERVAL = 250

function DeFiCountdownScreen(props: Props) {
  const [width, setWidth] = useState(0)
  const [countdown, setCountdown] = useState<CountdownValues | undefined>(undefined)

  const handleLayout = useCallback(({ nativeEvent }) => {
    setWidth(nativeEvent?.layout?.width ?? 0)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      const duration = DE_FI_RELEASE_DATE.diff(DateTime.local()).shiftTo(
        'days',
        'hours',
        'minutes',
        'seconds',
      )

      setCountdown({
        days: duration.days,
        hours: duration.hours,
        minutes: duration.minutes,
        seconds: Math.floor(duration.seconds),
        shift: Math.floor(duration.seconds * 3),
      })
    }, TIMER_INTERVAL)

    return () => {
      clearInterval(interval)
    }
  }, [])

  return (
    <ScrollView py={8}>
      <Column stretch onLayout={handleLayout}>
        <Arc width={width} flip />
        <Column alignCenter>
          <Text>Time left</Text>
          <Row height={78}>
            <Cell left={-150} width={60}>
              <Text fontSize={7} bold>
                {numeral(countdown?.days).format('00')}
              </Text>
              <Text color="textSecondary">days</Text>
            </Cell>
            <Cell left={-90} width={20}>
              <Text color="genericControlSecondary" fontSize={7} bold>
                :
              </Text>
            </Cell>
            <Cell left={-70} width={60}>
              <Text fontSize={7} bold>
                {numeral(countdown?.hours).format('00')}
              </Text>
              <Text color="textSecondary">hours</Text>
            </Cell>
            <Cell left={-10} width={20}>
              <Text color="genericControlSecondary" fontSize={7} bold>
                :
              </Text>
            </Cell>
            <Cell left="10px" width={60}>
              <Text fontSize={7} bold>
                {numeral(countdown?.minutes).format('00')}
              </Text>
              <Text color="textSecondary">mins</Text>
            </Cell>
            <Cell left={70} width={20}>
              <Text color="genericControlSecondary" fontSize={7} bold>
                :
              </Text>
            </Cell>
            <Cell left={90} width={60}>
              <Text fontSize={7} bold>
                {numeral(countdown?.seconds).format('00')}
              </Text>
              <Text color="textSecondary">secs</Text>
            </Cell>
          </Row>
        </Column>
        <Arc width={width} />
        <Separator mt={7} />
        <Text mt={7} mx={6} alignCenter>
          DeFi feature will allow you to earn crypto while using SappChat application. We have
          created an innovative and simple flow on utilising staking through an uniform interface.
        </Text>
      </Column>
    </ScrollView>
  )
}

export default DeFiCountdownScreen
