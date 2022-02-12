import React, { ComponentProps, useCallback } from 'react'

import ContactInviteItem from 'components/blocks/ListItems/ContactInvite'
import { FlatList } from 'components/ui'

import { ItemSeparator } from './styles'

type Props = ComponentProps<typeof FlatList> & {
  invites?: Api.Invite[]
  onInviteAccept?: (invite: Api.Invite) => void
  onInviteDecline?: (invite: Api.Invite) => void
}

function ContactInviteList({ invites, onInviteAccept, onInviteDecline, ...rest }: Props) {
  const renderInvite = useCallback(
    ({ item }: { item: Api.Invite }) => (
      <ContactInviteItem
        item={item}
        px={5}
        onAccept={() => onInviteAccept?.(item)}
        onDecline={() => onInviteDecline?.(item)}
      />
    ),
    [onInviteAccept, onInviteDecline],
  )

  return (
    <FlatList
      {...rest}
      ItemSeparatorComponent={ItemSeparator}
      data={invites}
      renderItem={renderInvite}
    />
  )
}

export default ContactInviteList
