import React, { useCallback, useEffect, useState } from 'react'

import findIndex from 'lodash/findIndex'
import isNil from 'lodash/isNil'
import map from 'lodash/map'

import { Column, Row } from 'components/ui'

import Indicator from './Indicator'
import ItemComponent from './Item'

type Value = string | number

interface Item {
  label: string
  value: Value
}

type Props = {
  height?: number | string
  indicatorHeight?: number
  items?: Item[]
  selectedIndex?: number
  selectedValue?: Value
  onChange?: (value?: Value) => void
}

function LightSectionControl({
  height,
  indicatorHeight,
  items,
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
    <Column backgroundColor="backgroundAccent" height={height} px={5}>
      <Row stretch>
        {map(items, (item, index) => (
          <ItemComponent
            active={index === currentIndex}
            key={item.value}
            title={item.label}
            onPress={handleItemPress(index)}
          />
        ))}
      </Row>
      <Indicator count={items?.length} height={indicatorHeight} index={currentIndex} />
    </Column>
  )
}

LightSectionControl.defaultProps = {
  height: 45,
  indicatorHeight: 2,
  items: undefined,
  selectedIndex: undefined,
  selectedValue: undefined,
  onChange: undefined,
}

export default LightSectionControl
