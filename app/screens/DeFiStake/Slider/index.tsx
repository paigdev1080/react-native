import React, { useCallback, useState } from 'react'
import Slider from 'rn-range-slider'

import Label from './Label'
import Notch from './Notch'
import Rail from './Rail'
import RailSelected from './RailSelected'
import Thumb from './Thumb'

function DeFiStakeSlider() {
  const [high, setHigh] = useState(0)

  const renderThumb = useCallback(() => <Thumb />, [])
  const renderRail = useCallback(() => <Rail />, [])
  const renderRailSelected = useCallback(() => <RailSelected />, [])
  const renderLabel = useCallback((value) => <Label text={value} />, [])
  const renderNotch = useCallback(() => <Notch />, [])
  const handleValueChange = useCallback((high) => {
    setHigh(high)
  }, [])

  return (
    <Slider
      floatingLabel={false}
      max={100}
      min={0}
      renderLabel={renderLabel}
      renderNotch={renderNotch}
      renderRail={renderRail}
      renderRailSelected={renderRailSelected}
      renderThumb={renderThumb}
      step={1}
      disableRange
      onValueChanged={handleValueChange}
    />
  )
}

export default DeFiStakeSlider
