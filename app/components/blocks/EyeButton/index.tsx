import React from 'react'
import { TouchableWithoutFeedback } from 'react-native-gesture-handler'

import Utils from 'utils'

import { EyeIcon } from './styles'

type EyeButtonProps = {
  active: boolean
  onPress: () => void
}

function EyeButton({ active, onPress }: EyeButtonProps) {
  return (
    <TouchableWithoutFeedback hitSlop={Utils.Presentational.getHitSlop(14)} onPress={onPress}>
      <EyeIcon active={active} />
    </TouchableWithoutFeedback>
  )
}

export default EyeButton
