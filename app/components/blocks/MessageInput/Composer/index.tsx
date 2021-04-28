import React, { useCallback, useRef } from 'react'

import { Input, InputContainer } from './styles'

type Props = {
  inputHeight: number
  placeholder?: string
  value: string
  onChangeValue: (value: string) => void
  onInputHeightChanged: (height: number) => void
}

type InputRef = {
  focus: () => void
}

function Composer({
  value,
  inputHeight,
  placeholder = 'Type something', // TODO: localize
  onChangeValue,
  onInputHeightChanged,
}: Props) {
  const heightRef = useRef(inputHeight)
  const inputRef = useRef<InputRef>()

  const handleChangeText = useCallback(
    (nextValue) => {
      onChangeValue(nextValue)
    },
    [onChangeValue],
  )

  const handlePress = useCallback(() => {
    inputRef.current?.focus()
  }, [])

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
    <InputContainer p={3} onPress={handlePress}>
      <Input
        height={inputHeight}
        placeholder={placeholder}
        py={0}
        ref={inputRef}
        value={value}
        onChangeText={handleChangeText}
        onContentSizeChange={handleContentSizeChange}
      />
    </InputContainer>
  )
}

export default Composer
