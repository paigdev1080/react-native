import React, { useCallback } from 'react'
import RNRangeSlider from 'rn-range-slider'

import Label from './Label'
import Notch from './Notch'
import Rail from './Rail'
import RailSelected from './RailSelected'
import Thumb from './Thumb'

type Props = {
  disabled?: boolean
  value?: number
  onChange?: (value: number) => void
}

function Slider({ disabled, value, onChange }: Props) {
  const renderThumb = useCallback(() => <Thumb />, [])
  const renderRail = useCallback(() => <Rail />, [])
  const renderRailSelected = useCallback(() => <RailSelected />, [])
  const renderLabel = useCallback((labelValue) => <Label text={labelValue} />, [])
  const renderNotch = useCallback(() => <Notch />, [])

  return (
    <RNRangeSlider
      disabled={disabled}
      floatingLabel={false}
      low={value}
      max={100}
      min={0}
      renderLabel={renderLabel}
      renderNotch={renderNotch}
      renderRail={renderRail}
      renderRailSelected={renderRailSelected}
      renderThumb={renderThumb}
      step={1}
      disableRange
      onValueChanged={onChange}
    />
  )
}

export default Slider
