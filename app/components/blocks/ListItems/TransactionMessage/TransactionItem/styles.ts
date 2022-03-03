import styled, { css } from 'styled-components/native'
import { mapToTheme } from 'styled-map'
import { margin, MarginProps, padding, PaddingProps, styleFn } from 'styled-system'

import { arrowIncomingIcon, arrowOutgoingIcon } from 'assets/images'

import { getColor } from 'services/theme'

import { Icon, Text } from 'components/ui'

type BubbleProps = PaddingProps

export const Bubble = styled.View<BubbleProps>`
  width: 50%;
  border-radius: 4px;
  background-color: ${getColor('chat.transactionItem.bubble.bg')};
  border: solid 2px ${getColor('chat.transactionItem.bubble.borderColor')};

  ${padding}
`

type OperationTypeProps = MarginProps & {
  request: boolean
}

const operationTypeRequestCss: styleFn = ({ request }) =>
  request &&
  css`
    background-color: ${getColor('chat.transactionItem.operationType.request.bg')};
    border: 1px solid ${getColor('chat.transactionItem.operationType.request.borderColor')};
  `

export const OperationType = styled.View<OperationTypeProps>`
  width: 15px;
  aspect-ratio: 1;
  border-radius: 2px;
  align-items: center;
  justify-content: center;
  background-color: ${getColor('chat.transactionItem.operationType.bg')};
  border: 1px solid ${getColor('chat.transactionItem.operationType.borderColor')};

  ${operationTypeRequestCss}
  ${margin}
`

type OperationTypeIconProps = {
  request: boolean
}

export const OperationTypeIcon = styled(Icon).attrs((props: OperationTypeIconProps) => ({
  glyph: props.request ? arrowIncomingIcon : arrowOutgoingIcon,
  tintColor: 'chat.transactionItem.operationTypeIcon.tintColor',
  size: 13,
}))<OperationTypeIconProps>``

type OperationNameProps = {
  request: boolean
}

const operationNameRequestCss: styleFn = ({ request }) =>
  request &&
  css`
    color: ${getColor('chat.transactionItem.operationName.request.color')};
  `

export const OperationName = styled(Text)<OperationNameProps>`
  color: ${getColor('chat.transactionItem.operationName.color')};

  ${operationNameRequestCss}
`

type AmountProps = {
  coin: string
}

// FIXME: Use right place for color
export const Amount = styled(Text)<AmountProps>`
  color: ${mapToTheme('components.walletListItem.container.bg', 'coin')};
`

export const Time = styled(Text)`
  color: ${getColor('chat.transactionItem.time.color')};
`

export const State = styled(Text)`
  color: ${getColor('chat.transactionItem.state.color')};
`
