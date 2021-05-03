import React from 'react'

import { arrowIncomingIcon, arrowOutgoingIcon, eyeFilledSmallIcon } from 'assets/images'

import { Icon, Row, Text } from 'components/ui'

import Button from './Button'
import { BalanceButtonContainer, Container, EyeIconContainer } from './styles'

enum Action {
  Send = 1,
  Request,
  Exchange,
  DeFi,
}

type Props = {
  height?: number
  opacity?: number
  onAction?: (action: Action) => void
  onVisibilityPress?: () => void
}

// TODO: localize
function WalletScreenHeader({ height, opacity, onAction, onVisibilityPress }: Props) {
  return (
    <Container height={height} opacity={opacity} px={5} py={3}>
      <Text color="textContrast" fontSize={2} numberOfLines={1}>
        My Balance
      </Text>
      <Row height={30} mt={3}>
        <BalanceButtonContainer onPress={onVisibilityPress}>
          <EyeIconContainer>
            <Icon glyph={eyeFilledSmallIcon} size={13} />
          </EyeIconContainer>
        </BalanceButtonContainer>
        <Text color="textContrast" fontSize={6} bold>
          $--.--
        </Text>
      </Row>
      <Row mt={6}>
        <Button
          backgroundColor="screens.wallet.button.send.backgroundColor"
          borderColor="screens.wallet.button.send.borderColor"
          icon={{
            glyph: arrowOutgoingIcon,
            size: 25,
          }}
          title="Send"
          onPress={() => {
            onAction?.(Action.Send)
          }}
        />
        <Button
          backgroundColor="screens.wallet.button.request.backgroundColor"
          borderColor="screens.wallet.button.request.borderColor"
          icon={{
            glyph: arrowIncomingIcon,
            size: 25,
          }}
          title="Request"
          onPress={() => {
            onAction?.(Action.Request)
          }}
        />
        <Button
          backgroundColor="screens.wallet.button.exchange.backgroundColor"
          borderColor="screens.wallet.button.exchange.borderColor"
          title="Exchange"
          hidden
          onPress={() => {
            onAction?.(Action.Exchange)
          }}
        />
        <Button
          backgroundColor="screens.wallet.button.defi.backgroundColor"
          borderColor="screens.wallet.button.defi.borderColor"
          title="DeFi"
          hidden
          onPress={() => {
            onAction?.(Action.DeFi)
          }}
        />
      </Row>
    </Container>
  )
}

WalletScreenHeader.defaultProps = {
  height: undefined,
  opacity: 1,
  onAction: undefined,
  onVisibilityPress: undefined,
}

WalletScreenHeader.Action = Action

export default WalletScreenHeader
