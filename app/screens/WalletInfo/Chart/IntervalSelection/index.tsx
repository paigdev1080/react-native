import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { pick } from '@styled-system/props'
import { MarginProps, PaddingProps } from 'styled-system'

import map from 'lodash/map'

import { Row } from 'components/ui'

import Item from './Item'

import { Interval } from '../utils'

type Props = MarginProps &
  PaddingProps & {
    value?: Interval
    onChange?: (value: Interval) => void
  }

function WalletInfoScreenChartIntervalSelection({ value, onChange, ...rest }: Props) {
  const [currentValue, setCurrentValue] = useState(value)

  const items = useMemo(
    () => [
      {
        label: '1H',
        value: Interval.oneHour,
      },
      {
        label: '24H',
        value: Interval.oneDay,
      },
      {
        label: '7D',
        value: Interval.sevenDays,
      },
      {
        label: '30D',
        value: Interval.thirtyDays,
      },
      {
        label: '90D',
        value: Interval.ninetyDays,
      },
      {
        label: '1Y',
        value: Interval.oneYear,
      },
      {
        label: 'All',
        value: Interval.all,
      },
    ],
    [],
  )

  useEffect(() => {
    if (!value) return

    setCurrentValue(value)
  }, [value])

  const handleItemPress = useCallback(
    (itemValue) => () => {
      setCurrentValue(itemValue)
      onChange?.(itemValue)
    },
    [onChange],
  )

  return (
    <Row {...pick(rest)} justifyBetween>
      {map(items, (item) => (
        <Item
          key={item.label}
          selected={item.value === currentValue}
          title={item.label}
          onPress={handleItemPress(item.value)}
        />
      ))}
    </Row>
  )
}

WalletInfoScreenChartIntervalSelection.defaultProps = {
  value: Interval.oneHour,
  onChange: undefined,
}

export default WalletInfoScreenChartIntervalSelection
