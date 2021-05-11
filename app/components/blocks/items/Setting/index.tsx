import React from 'react'
import { pick } from '@styled-system/props'
import { PaddingProps } from 'styled-system'

import { Row, Text } from 'components/ui'

import { ChevronIcon, Container } from './styles'

type Props = PaddingProps & {
  title: string
  renderAccessory?: () => Element
  renderIcon: () => Element
  onPress?: () => void
}

function SettingItem({ title, renderIcon, renderAccessory, onPress, ...restProps }: Props) {
  return (
    <Container {...pick(restProps)} onPress={onPress}>
      <Row mr={3} width={24} justifyCenter>
        {renderIcon()}
      </Row>

      <Text numberOfLines={1} stretch>
        {title}
      </Text>

      {renderAccessory?.() || <ChevronIcon />}
    </Container>
  )
}

export default SettingItem
