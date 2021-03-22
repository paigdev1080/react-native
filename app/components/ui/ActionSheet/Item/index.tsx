import React, { useCallback, useState } from 'react'
import { TouchableWithoutFeedback } from 'react-native-gesture-handler'

import Text from 'components/ui/Text'
import { Column } from 'components/ui/View'

import { Container, Icon, itemColor } from './styles'

import { Option } from '../types'

type Props = {
  option: Option
  onPress: (option: Option) => void
}

function OptionItem({ option, onPress }: Props) {
  const [pressed, setPressed] = useState(false)
  const color = itemColor({ pressed, style: option.style })

  const handlePress = useCallback(() => {
    onPress(option)
  }, [option, onPress])

  const handlePressIn = useCallback(() => {
    setPressed(true)
  }, [])

  const handlePressOut = useCallback(() => {
    setPressed(false)
  }, [])

  return (
    <TouchableWithoutFeedback
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
    >
      <Container color={color} pressed={pressed}>
        {option.iconGlyph && (
          <Column mr={4} width={18} alignCenter justifyCenter>
            <Icon {...option.iconProps} glyph={option.iconGlyph} tintColor={color} />
          </Column>
        )}

        <Text color={color}>{option.label}</Text>
      </Container>
    </TouchableWithoutFeedback>
  )
}

export default OptionItem
