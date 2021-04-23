import React, { useCallback, useState } from 'react'
import { StackHeaderProps } from '@react-navigation/stack'
import { useDebouncedCallback } from 'use-debounce'

import { SafeAreaView } from 'services/safeArea'

import { Row, StatusBar } from 'components/ui'

import { Container, Input } from './styles'

type Props = StackHeaderProps & {
  formatValue?: (value: string) => string

  scene: {
    descriptor: {
      options: {
        onSearchChange?: (value: string) => void
      }
    }
  }
}

function SearchHeader({ scene, formatValue }: Props) {
  const [value, setValue] = useState('')

  const debouncedSearchChange = useDebouncedCallback((nextValue) => {
    scene?.descriptor?.options?.onSearchChange?.(nextValue)
  }, 500)

  const handleChange = useCallback(
    (rawValue: string) => {
      const nextValue = formatValue(rawValue)

      setValue(nextValue)
      debouncedSearchChange.callback(nextValue)
    },
    [debouncedSearchChange, formatValue],
  )

  return (
    <Container>
      <StatusBar barStyle="light-content" />

      <SafeAreaView top>
        <Row height="42px" pt={2} px={5}>
          <Input px={5} py={0} returnKeyType="search" value={value} onChangeText={handleChange} />
        </Row>
      </SafeAreaView>
    </Container>
  )
}

SearchHeader.defaultProps = {
  formatValue: (value: string) => value || '',
}

export default SearchHeader
