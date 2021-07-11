import React, { forwardRef, useCallback, useImperativeHandle, useRef } from 'react'

import { Input, InputContainer } from './styles'

type Props = {
  inputHeight: number
  placeholder?: string
  value: string
  onChangeValue: (value: string) => void
  onFocus?: () => void
  onInputHeightChanged: (height: number) => void
}

type InputRef = {
  blur: () => void
  focus: () => void
}

type Ref = {
  blur?: () => void
  focus?: () => void
}

const Composer = forwardRef<Ref, Props>(
  (
    {
      value,
      inputHeight,
      placeholder = 'Type something', // TODO: localize
      onChangeValue,
      onFocus,
      onInputHeightChanged,
    }: Props,
    ref,
  ) => {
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

    useImperativeHandle(
      ref,
      () => ({
        // NOTE: do NOT pass function as object here. doesn't work
        blur: () => {
          inputRef.current?.blur()
        },
        focus: () => {
          inputRef.current?.focus()
        },
        // --
      }),
      [],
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
          onFocus={onFocus}
        />
      </InputContainer>
    )
  },
)

export default Composer
