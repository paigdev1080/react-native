import React from 'react'

import { Icon, Text } from 'components/ui'

import { Container, IconContainer } from './styles'

type Props = {
  backgroundColor?: string
  borderColor?: string
  hidden?: boolean
  icon?: {
    glyph: number
    size: number
  }
  title?: string
  onPress?: () => void
}

function WalletScreenHeaderButton({
  backgroundColor,
  borderColor,
  hidden,
  icon,
  title,
  onPress,
}: Props) {
  return (
    <Container disabled={hidden} hidden={hidden} onPress={onPress}>
      <IconContainer backgroundColor={backgroundColor} borderColor={borderColor}>
        {!!icon && <Icon glyph={icon.glyph} size={icon.size} />}
      </IconContainer>
      <Text color="textContrast" mt={3} numberOfLines={1} semiBold>
        {title}
      </Text>
    </Container>
  )
}

WalletScreenHeaderButton.defaultProps = {
  backgroundColor: undefined,
  borderColor: undefined,
  hidden: false,
  icon: undefined,
  title: undefined,
  onPress: undefined,
}

export default WalletScreenHeaderButton
