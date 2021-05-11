/* eslint no-param-reassign: 0 */

import React, { useEffect, useMemo, useState } from 'react'
import { DataProvider, LayoutProvider, RecyclerListView } from 'recyclerlistview'

import compact from 'lodash/compact'
import concat from 'lodash/concat'
import head from 'lodash/head'
import isEmpty from 'lodash/isEmpty'
import map from 'lodash/map'
import toUpper from 'lodash/toUpper'

import { SafeAreaView } from 'services/safeArea'

import Utils from 'utils'

import { ContactItem } from 'components/blocks'
import { Column } from 'components/ui'

import SectionItem from './SectionItem'
import UserItem from './UserItem'

type Props = {
  contacts: Api.Contact[]
  users: Api.User[]
  onContactPress: (contact: Api.Contact) => void
  onUserInvite: (userId: string) => void
  onUserPress: (user: Api.User) => void
}

type Item = {
  type: ItemType
  data: any
  letter?: string | null
  firstInSection?: boolean
}

enum ItemType {
  Contact = 'Contact',
  User = 'User',
  Section = 'Section',
}

function ResultList({ users, contacts, onUserInvite, onUserPress, onContactPress }: Props) {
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
            case ItemType.User:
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
      const uList = map(users, (item, index) => ({
        type: ItemType.User,
        data: item,
        firstInSection: index === 0,
      }))
      const uSection = { type: ItemType.Section, data: 'Global Search' }
      const cSection = { type: ItemType.Section, data: 'Contacts' }

      const data = compact(
        concat<Item | null>(
          isEmpty(uList) ? null : uSection,
          isEmpty(uList) ? null : uList,
          isEmpty(uList) || isEmpty(cList) ? null : cSection,
          cList,
        ),
      )

      return prevState.cloneWithRows(data)
    })
  }, [contacts, users])

  if (isEmpty(dataProvider.getAllData())) {
    return <Column stretch onLayout={handleLayout} />
  }

  const rowRenderer = (type: any, item: Item) => {
    switch (type) {
      case ItemType.Section:
        return <SectionItem label={item.data} />
      case ItemType.User:
        return (
          <UserItem
            first={item.firstInSection || false}
            user={item.data}
            onInvite={onUserInvite}
            onPress={onUserPress}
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

  const renderFooter = (): JSX.Element | JSX.Element[] => <SafeAreaView bottom />

  return (
    <Column stretch onLayout={handleLayout}>
      <RecyclerListView
        dataProvider={dataProvider}
        layoutProvider={layoutProvider}
        renderFooter={renderFooter}
        rowRenderer={rowRenderer}
      />
    </Column>
  )
}

export default ResultList
