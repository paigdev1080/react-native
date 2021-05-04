import React, { useCallback, useState } from 'react'
import { TouchableWithoutFeedback } from 'react-native-gesture-handler'

import Text from 'components/ui/Text'
import { Column, Row } from 'components/ui/View'

import { ChevronIcon, Container, Icon, itemColor } from './styles'

import { Option } from '../types'

type Props = {
  option: Option
  onPress: () => void
}

function OptionItem({ option, onPress }: Props) {
  const [pressed, setPressed] = useState(false)
  const color = itemColor({ pressed, style: option.style })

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
          {option.iconGlyph && (
            <Column mr={4} width={18} alignCenter justifyCenter>
              <Icon {...option.iconProps} glyph={option.iconGlyph} tintColor={color} />
            </Column>
          )}
          <Text fontSize={2} numberOfLines={1} medium>
            {option.label}
          </Text>
        </Row>
        <ChevronIcon />
      </Container>
    </TouchableWithoutFeedback>
  )
}

export default OptionItem
