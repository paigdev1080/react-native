import React, { useCallback, useMemo, useState } from 'react'
import { TouchableWithoutFeedback } from 'react-native-gesture-handler'

import isFunction from 'lodash/isFunction'

import Text from 'components/ui/Text'
import { Column, Row } from 'components/ui/View'

import { Option } from '../types'
import { ChevronIcon, Container, Icon, itemColor } from './styles'

type Props = {
  option: Option
  onPress: () => void
}

function OptionItem({ option, onPress }: Props) {
  const [pressed, setPressed] = useState(false)
  const color = itemColor({ pressed, style: option.style })

  const icon = useMemo(() => {
    if (isFunction(option.renderIcon)) {
      return option.renderIcon()
    }

    if (option.iconGlyph) {
      return (
        <Column mr={4} width={18} alignCenter justifyCenter>
          <Icon {...option.iconProps} glyph={option.iconGlyph} tintColor={color} />
        </Column>
      )
    }

    return null
  }, [color, option])

  const handlePressIn = useCallback(() => {
    setPressed(true)
  }, [])

  const handlePressOut = useCallback(() => {
    setPressed(false)
  }, [])

  return (
    <TouchableWithoutFeedback
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
    >
      <Container color={color} pressed={pressed}>
        <Row>
          {icon}
          {/* TODO: temp fix for text color */}
          <Text
            color={option.style === 'destructive' ? 'statusNegative' : undefined}
            fontSize={2}
            numberOfLines={1}
            medium
          >
            {option.label}
          </Text>
        </Row>
        {!option.arrowHidden && <ChevronIcon />}
      </Container>
    </TouchableWithoutFeedback>
  )
}

export default OptionItem
