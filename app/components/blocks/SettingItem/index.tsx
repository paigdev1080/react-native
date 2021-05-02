import React from 'react'

import { Row, Text } from 'components/ui'

import { ChevronIcon, Container } from './styles'

type Props = {
  title: string
  renderIcon: () => Element
}

function SettingItem({ title, renderIcon }: Props) {
  return (
    <Container px={6}>
      <Row mr={3} width="24px" justifyCenter>
        {renderIcon()}
      </Row>

      <Text numberOfLines={1} medium stretch>
        {title}
      </Text>

      <ChevronIcon />
    </Container>
  )
}

export default SettingItem
