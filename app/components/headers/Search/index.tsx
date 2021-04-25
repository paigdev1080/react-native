import React, { useCallback, useState } from 'react'
import { StackActions } from '@react-navigation/native'
import { StackHeaderProps } from '@react-navigation/stack'
import { useDebouncedCallback } from 'use-debounce'

import { SafeAreaView } from 'services/safeArea'

import { Row, StatusBar } from 'components/ui'

import { ActionButton, ChevronIcon, Container, Input } from './styles'

type Props = StackHeaderProps & {
  placeholder?: string
  scene: {
    descriptor: {
      options: {
        onSearchChange?: (value: string) => void
      }
    }
  }
  formatValue?: (value: string) => string
}

function SearchHeader({ scene, previous, navigation, placeholder, formatValue }: Props) {
  const [value, setValue] = useState('')

  const debouncedSearchChange = useDebouncedCallback((nextValue) => {
    scene?.descriptor?.options?.onSearchChange?.(nextValue)
  }, 500)

  const debouncedGoBack = useDebouncedCallback(() => {
    if (navigation.isFocused() && navigation.canGoBack()) {
      navigation.dispatch({
        ...StackActions.pop(),
        source: scene.route.key,
      })
    }
  }, 50)

  const handleChange = useCallback(
    (rawValue: string) => {
      const nextValue = formatValue ? formatValue(rawValue) : rawValue

      setValue(nextValue)
      debouncedSearchChange.callback(nextValue)
    },
    [debouncedSearchChange, formatValue],
  )

  const renderBackButton = () => {
    if (previous) {
      return (
        <ActionButton mr={4} onPress={debouncedGoBack.callback}>
          <ChevronIcon />
        </ActionButton>
      )
    }

    return null
  }

  return (
    <Container>
      <StatusBar barStyle="light-content" />

      <SafeAreaView top>
        <Row height="42px" pt={2} px={5} alignCenter>
          {renderBackButton()}

          <Input
            placeholder={placeholder}
            px={5}
            py={0}
            returnKeyType="search"
            value={value}
            onChangeText={handleChange}
          />
        </Row>
      </SafeAreaView>
    </Container>
  )
}

SearchHeader.defaultProps = {
  formatValue: (value: string) => value || '',
}

export default SearchHeader
