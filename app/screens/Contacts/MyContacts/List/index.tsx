/* eslint no-param-reassign: 0 */

import React, { useEffect, useMemo, useState } from 'react'
import { DataProvider, LayoutProvider, RecyclerListView } from 'recyclerlistview'

import compact from 'lodash/compact'
import concat from 'lodash/concat'
import head from 'lodash/head'
import isEmpty from 'lodash/isEmpty'
import map from 'lodash/map'
import toUpper from 'lodash/toUpper'

import Utils from 'utils'

import { ContactItem, SectionalContactList } from 'components/blocks'
import { Column } from 'components/ui'

import InviteItem from './InviteItem'
import SectionItem from './SectionItem'

type Props = {
  contacts: Api.Contact[]
  invites: Api.Invite[]
  onContactPress: (contact: Api.Contact) => void
  onInviteAccept: (invite: Api.Invite) => void
  onInviteReject: (invite: Api.Invite) => void
}

type Item = {
  type: ItemType
  data: any
  letter?: string | null
  firstInSection?: boolean
}

enum ItemType {
  Contact = 'Contact',
  Invite = 'Invite',
  Section = 'Section',
}

function ContactList({ invites, contacts, onInviteAccept, onInviteReject, onContactPress }: Props) {
  const [width, setWidth] = useState(0)
  const [dataProvider, setDataProvider] = useState(new DataProvider((r1, r2) => r1 !== r2))

  const layoutProvider = useMemo(
    () =>
      new LayoutProvider(
        (index) => dataProvider.getDataForIndex(index)?.type || 1,
        (type, dim) => {
          switch (type) {
            case ItemType.Section:
              dim.width = width
              dim.height = 30
              break
            case ItemType.Contact:
            case ItemType.Invite:
              dim.width = width
              dim.height = 74
              break
            default:
              break
          }
        },
      ),
    [dataProvider, width],
  )

  const handleLayout = (event: any) => {
    setWidth(event.nativeEvent.layout.width)
  }

  useEffect(() => {
    setDataProvider((prevState) => {
      const cList = map(contacts, (item, index) => {
        const prevLetter = toUpper(head(Utils.User.getNickname(contacts[index - 1]?.user)))
        const nextLetter = toUpper(head(Utils.User.getNickname(item.user)))

        return {
          type: ItemType.Contact,
          data: item,
          letter: prevLetter !== nextLetter ? nextLetter : null,
          firstInSection: index === 0,
        }
      })
      const iList = map(invites, (item, index) => ({
        type: ItemType.Invite,
        data: item,
        firstInSection: index === 0,
      }))
      const iSection = { type: ItemType.Section, data: 'Invitations' }
      const cSection = { type: ItemType.Section, data: 'Contacts' }

      const data = compact(
        concat<Item | null>(
          isEmpty(iList) ? null : iSection,
          isEmpty(iList) ? null : iList,
          isEmpty(iList) || isEmpty(cList) ? null : cSection,
          cList,
        ),
      )

      return prevState.cloneWithRows(data)
    })
  }, [invites, contacts])

  if (isEmpty(dataProvider.getAllData())) {
    return <Column stretch onLayout={handleLayout} />
  }

  const rowRenderer = (type: any, item: Item) => {
    switch (type) {
      case ItemType.Section:
        return <SectionItem label={item.data} />
      case ItemType.Invite:
        return (
          <InviteItem
            first={item.firstInSection || false}
            invite={item.data}
            onInviteAccept={onInviteAccept}
            onInviteReject={onInviteReject}
          />
        )
      case ItemType.Contact:
        return (
          <ContactItem
            contact={item.data}
            contentProps={{ pr: 6 }}
            first={item.firstInSection || false}
            letter={item.letter}
            withLetter
            onPress={onContactPress}
          />
        )
      default:
        return null
    }
  }

  return (
    <Column stretch onLayout={handleLayout}>
      <RecyclerListView
        dataProvider={dataProvider}
        layoutProvider={layoutProvider}
        rowRenderer={rowRenderer}
      />
    </Column>
  )
}

export default ContactList
