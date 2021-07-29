import React, { forwardRef, useCallback, useImperativeHandle, useRef } from 'react'

import { stickersIcon } from 'assets/images'

import { Icon } from 'components/ui'

import { Container, Input, StickersButton } from './styles'

type Props = {
  maxHeight?: number
  placeholder?: string
  value: string
  onChangeValue: (value: string) => void
  onFocus?: () => void
  onStickersPress?: () => void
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
      maxHeight,
      value,
      placeholder = 'Type something', // TODO: localize
      onChangeValue,
      onFocus,
      onStickersPress,
    }: Props,
    ref,
  ) => {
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
      <Container pl={3} pr={7} py={3} onPress={handlePress}>
        <Input
          maxHeight={maxHeight}
          placeholder={placeholder}
          py={0}
          ref={inputRef}
          value={value}
          onChangeText={handleChangeText}
          onFocus={onFocus}
        />
        <StickersButton right={0} onPress={onStickersPress}>
          <Icon glyph={stickersIcon} height={21} width={20} />
        </StickersButton>
      </Container>
    )
  },
)

export default Composer
