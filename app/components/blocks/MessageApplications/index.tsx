import React from 'react'
import { pick } from '@styled-system/props'
import { MarginProps, PaddingProps } from 'styled-system'

import { arrowIncomingIcon, arrowOutgoingIcon, galleryIcon } from 'assets/images'

import { Icon, Row } from 'components/ui'

import { Button } from './styles'
import { Routes } from "constants/navigation";

enum Action {
  SendCoins = 1,
  RequestCoins,
  SendAttachment,
  SearchGifs,
}

type Props = MarginProps &
  PaddingProps & {
    onAction?: (action: Action) => void
  }

function MessageApplications({ onAction, ...rest }: Props) {
  return (
    <Row {...pick(rest)} height={58}>
      <Button
        onPress={() => {
          onAction?.(Action.SearchGifs)
        }}
      >
        <Icon glyph={galleryIcon} size={18} tintColor="genericControlPale" />
      </Button>

      <Button
        onPress={() => {
          onAction?.(Action.SendAttachment)
        }}
      >
        <Icon glyph={galleryIcon} size={18} tintColor="genericControlPale" />
      </Button>

      <Button
        onPress={() => {
          onAction?.(Action.SendCoins)
        }}
      >
        <Icon glyph={arrowOutgoingIcon} size={25} tintColor="genericPrimary" />
      </Button>

      <Button
        onPress={() => {
          onAction?.(Action.RequestCoins)
        }}
      >
        <Icon glyph={arrowIncomingIcon} size={25} tintColor="genericControlPale" />
      </Button>
    </Row>
  )
}

MessageApplications.Action = Action

export default MessageApplications
