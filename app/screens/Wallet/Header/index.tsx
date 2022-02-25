import React from 'react'
import numeral from 'numeral'

import { eyeFilledSmallIcon } from 'assets/images'
import ArrowIncoming from 'assets/images/icons/arrowIncoming.svg'
import ArrowOutgoing from 'assets/images/icons/arrowOutgoing.svg'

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
      <Text color="text" fontSize={2} numberOfLines={1}>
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
        <Text color="text" fontSize={3} semiBold>
          {numeral(value).format('$0,0.00')}
        </Text>
      </Row>
      <Row mt={5}>
        <Button
          backgroundColor="screen.wallet.button.request.backgroundColor"
          icon={<ArrowIncoming height={15} width={15} />}
          title="Receive"
          onPress={() => {
            onAction?.(Action.Request)
          }}
        />
        <Button
          backgroundColor="screen.wallet.button.send.backgroundColor"
          icon={<ArrowOutgoing height={15} width={15} />}
          title="Send"
          onPress={() => {
            onAction?.(Action.Send)
          }}
        />
        {/* TODO: temp rows for fix layout */}
        <Row stretch />
        <Row stretch />
        {/* -- */}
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
