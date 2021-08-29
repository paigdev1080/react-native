import React from 'react'
import { pick } from '@styled-system/props'

import { chevronRightIcon, trustwalletSmallImage } from 'assets/images'

import { Icon, Row, Text } from 'components/ui'

import { Container, ContainerProps } from './styles'

type Props = ContainerProps & {
  onPress?: () => void
}

function WalletAddTrustwalletLink({ onPress, ...rest }: Props) {
  return (
    <Container {...pick(rest)} alignCenter onPress={onPress}>
      <Row alignCenter>
        <Icon glyph={trustwalletSmallImage} size={24} />
        <Text ml={3}>Open in TrustWallet</Text>
      </Row>
      <Icon glyph={chevronRightIcon} height={16} tintColor="genericPrimary" width={9} />
    </Container>
  )
}

export default WalletAddTrustwalletLink
