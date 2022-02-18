import React from 'react'
import numeral from 'numeral'

import { arrowIncomingIcon, arrowOutgoingIcon, eyeFilledSmallIcon } from 'assets/images'

import useWalletValue from 'services/wallet/value'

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

const TEMP_HIDE_VISIBILITY_CONTROL = true

// TODO: localize
function WalletScreenHeader({ height, opacity, onAction, onVisibilityPress }: Props) {
  const { value } = useWalletValue()

  return (
    <Container height={height} opacity={opacity} px={5} py={3}>
      <Text color="textContrast" fontSize={2} numberOfLines={1}>
        My Balance
      </Text>
      <Row height={30} mt={3}>
        {!TEMP_HIDE_VISIBILITY_CONTROL && (
          <BalanceButtonContainer onPress={onVisibilityPress}>
            <EyeIconContainer>
              <Icon glyph={eyeFilledSmallIcon} size={13} />
            </EyeIconContainer>
          </BalanceButtonContainer>
        )}
        <Text color="textContrast" fontSize={3} semiBold>
          {numeral(value).format('$0,0.00')}
        </Text>
      </Row>
      <Row mt={6}>
        <Button
          backgroundColor="screen.wallet.button.send.backgroundColor"
          borderColor="screen.wallet.button.send.borderColor"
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
          backgroundColor="screen.wallet.button.request.backgroundColor"
          borderColor="screen.wallet.button.request.borderColor"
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
          backgroundColor="screen.wallet.button.exchange.backgroundColor"
          borderColor="screen.wallet.button.exchange.borderColor"
          title="Exchange"
          hidden
          onPress={() => {
            onAction?.(Action.Exchange)
          }}
        />
        <Button
          backgroundColor="screen.wallet.button.defi.backgroundColor"
          borderColor="screen.wallet.button.defi.borderColor"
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
