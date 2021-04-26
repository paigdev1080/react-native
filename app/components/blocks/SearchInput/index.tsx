import React, { useCallback, useState } from 'react'
import { useDebouncedCallback } from 'use-debounce'

import { Container } from './styles'

type Props = {
  debounceDelay?: number
  format: (value: string) => string
  placeholder?: string
  stretch?: boolean
  onChange: (value: string) => void
}

function SearchInput({ placeholder, debounceDelay, stretch, format, onChange }: Props) {
  const [value, setValue] = useState('')

  const debouncedChange = useDebouncedCallback((nextValue) => {
    onChange(nextValue)
  }, debounceDelay)

  const handleChange = useCallback(
    (rawValue: string) => {
      const nextValue = format?.(rawValue)

      setValue(nextValue)
      debouncedChange.callback(nextValue)
    },
    [debouncedChange, format],
  )

  return (
    <Container
      placeholder={placeholder}
      px={5}
      py={0}
      returnKeyType="search"
      stretch={stretch}
      value={value}
      onChangeText={handleChange}
    />
  )
}

SearchInput.defaultProps = {
  debounceDelay: 500,
  placeholder: '',
  stretch: undefined,
}

export default SearchInput
