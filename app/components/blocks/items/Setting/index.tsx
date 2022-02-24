import React, { useMemo } from 'react'
import { pick } from '@styled-system/props'
import { PaddingProps } from 'styled-system'

import { Row, Text } from 'components/ui'

import { ChevronIcon, Container } from './styles'

type Props = PaddingProps & {
  arrowHidden?: boolean
  title: string
  renderAccessory?: () => Element | null
  renderIcon: () => Element
  onPress?: () => void
}

function SettingItem({
  arrowHidden,
  title,
  renderIcon,
  renderAccessory,
  onPress,
  ...restProps
}: Props) {
  const accessory = useMemo(() => {
    if (renderAccessory) {
      return renderAccessory()
    }

    return !arrowHidden ? <ChevronIcon /> : null
  }, [arrowHidden, renderAccessory])

  return (
    <Container {...pick(restProps)} onPress={onPress}>
      <Row mr={3} width={24} justifyCenter>
        {renderIcon()}
      </Row>

      <Text numberOfLines={1} stretch>
        {title}
      </Text>

      {accessory}
    </Container>
  )
}

export default SettingItem
