import React from 'react'

import { Row, Text } from 'components/ui'

import { ChevronIcon, Container } from './styles'

type Props = {
  title: string
  renderIcon?: () => Element
  onPress?: () => void
}

function SettingItem({ title, renderIcon, onPress }: Props) {
  // WHAT THE HELL ?!?!?! WHY PX HERE ?!? PX FROM PROPS !!!!!
  return (
    <Container px={6} onPress={onPress}>
      {!!renderIcon && (
        <Row mr={3} width={24} justifyCenter>
          {renderIcon?.()}
        </Row>
      )}

      <Text numberOfLines={1} medium stretch>
        {title}
      </Text>

      <ChevronIcon />
    </Container>
  )
}

SettingItem.defaultProps = {
  renderIcon: undefined,
  onPress: undefined,
}

export default SettingItem
