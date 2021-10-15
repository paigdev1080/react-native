import React, { useCallback, useEffect, useState } from 'react'
import { pick } from '@styled-system/props'
import { MarginProps } from 'styled-system'

import { Column, Pill, Row, Slider } from 'components/ui'

type Props = MarginProps & {
  disabled?: boolean
  value?: number
  onChange?: (value: number) => void
}

function CurrencyAmountInput({ disabled, value, onChange, ...rest }: Props) {
  const [currentValue, setCurrentValue] = useState(0)

  useEffect(() => {
    setCurrentValue(value ?? 0)
  }, [value])

  const handlePillAction = useCallback(
    (percentage: number) => () => {
      setCurrentValue(percentage * 100)
      onChange?.(percentage)
    },
    [onChange],
  )

  const handleSliderChange = useCallback(
    (sliderValue: number) => {
      setCurrentValue(sliderValue)
      onChange?.(sliderValue / 100)
    },
    [onChange],
  )

  return (
    <Column {...pick(rest)}>
      <Slider disabled={disabled} value={currentValue} onChange={handleSliderChange} />
      <Row mt={7} justifyBetween>
        <Pill disabled={disabled} title="25%" onPress={handlePillAction(0.25)} />
        <Pill disabled={disabled} title="50%" onPress={handlePillAction(0.5)} />
        <Pill disabled={disabled} title="75%" onPress={handlePillAction(0.75)} />
        <Pill disabled={disabled} title="Use Max" onPress={handlePillAction(1.0)} />
      </Row>
    </Column>
  )
}

export default CurrencyAmountInput
