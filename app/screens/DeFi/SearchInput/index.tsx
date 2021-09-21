import React, { forwardRef, useCallback, useImperativeHandle, useRef } from 'react'

import { searchIcon } from 'assets/images'

import { Icon } from 'components/ui'

import { Container, Input, SearchButton } from './styles'

type Props = {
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

const SearchInput = forwardRef<Ref, Props>(
  (
    {
      value,
      placeholder = '', // TODO: localize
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
      <Container px={4} py={4} onPress={handlePress}>
        <Input
          placeholder={placeholder}
          py={0}
          ref={inputRef}
          value={value}
          onChangeText={handleChangeText}
          onFocus={onFocus}
        />
        <SearchButton onPress={onStickersPress}>
          <Icon glyph={searchIcon} height={15} tintColor="input.tintColor" width={15} />
        </SearchButton>
      </Container>
    )
  },
)

export default SearchInput
