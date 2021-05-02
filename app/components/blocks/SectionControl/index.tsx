import React, { useCallback, useEffect, useState } from 'react'

import findIndex from 'lodash/findIndex'
import isNil from 'lodash/isNil'
import map from 'lodash/map'

import { Column, Row } from 'components/ui'

import ItemComponent from './Item'
import { Indicator, IndicatorRow } from './styles'

type Value = string | number

interface Item {
  label: string
  value: Value
}

type Props = {
  height?: number | string
  indicatorHeight?: number
  items?: Item[]
  light?: boolean
  selectedIndex?: number
  selectedValue?: Value
  onChange?: (value?: Value) => void
}

// TODO: animate section change ?
function SectionControl({
  height,
  indicatorHeight,
  items,
  light,
  selectedIndex,
  selectedValue,
  onChange,
}: Props) {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    if (isNil(selectedIndex)) return

    setCurrentIndex(selectedIndex)
  }, [selectedIndex])

  useEffect(() => {
    if (!selectedValue) return

    setCurrentIndex(findIndex(items, ({ value }) => value === selectedValue))
  }, [items, selectedValue])

  const handleItemPress = useCallback(
    (index) => () => {
      setCurrentIndex(index)
      onChange?.(items?.[index]?.value)
    },
    [items, onChange],
  )

  return (
    <Column height={height}>
      <Row stretch>
        {map(items, (item, index) => (
          <ItemComponent
            active={index === currentIndex}
            key={item.value}
            light={light}
            title={item.label}
            onPress={handleItemPress(index)}
          />
        ))}
      </Row>
      <IndicatorRow height={indicatorHeight}>
        <Indicator count={items?.length} index={currentIndex} light={light} />
      </IndicatorRow>
    </Column>
  )
}

SectionControl.defaultProps = {
  height: 45,
  indicatorHeight: 3,
  items: undefined,
  light: false,
  selectedIndex: undefined,
  selectedValue: undefined,
  onChange: undefined,
}

export default SectionControl
