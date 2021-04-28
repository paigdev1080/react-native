import React, { useCallback, useRef } from 'react'

import { Input, InputContainer } from './styles'

type Props = {
  inputHeight: number
  inputLineHeight: number
  placeholder?: string
  value: string
  onChangeValue: (value: string) => void
  onInputHeightChanged: (height: number) => void
}

function Composer({
  value,
  inputHeight,
  inputLineHeight,
  placeholder = 'Type something',
  onChangeValue,
  onInputHeightChanged,
}: Props) {
  const heightRef = useRef(inputHeight)

  const handleChangeText = useCallback(
    (nextValue) => {
      onChangeValue(nextValue)
    },
    [onChangeValue],
  )

  const handleContentSizeChange = useCallback(
    (event: any) => {
      const layout = event.nativeEvent.contentSize

      if (!heightRef.current !== layout.height) {
        heightRef.current = layout.height
        onInputHeightChanged(layout.height)
      }
    },
    [onInputHeightChanged],
  )

  return (
    <InputContainer p={3}>
      <Input
        height={inputHeight}
        lineHeight={inputLineHeight}
        placeholder={placeholder}
        py={0}
        value={value}
        onChangeText={handleChangeText}
        onContentSizeChange={handleContentSizeChange}
      />
    </InputContainer>
  )
}

export default Composer
