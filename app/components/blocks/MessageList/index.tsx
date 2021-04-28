/* eslint no-param-reassign: 0 */

import React, { useEffect, useMemo, useState } from 'react'
import { DataProvider, LayoutProvider } from 'recyclerlistview'

import isEmpty from 'lodash/isEmpty'
import map from 'lodash/map'

import { Column } from 'components/ui'

import { Item, List } from './styles'
import UserMessageItem from './UserMessageItem'

type Props = {
  messages: Api.ChatMessage[]
}

type Item = {
  type: ItemType
  data: any
}

enum ItemType {
  DaySeparator = 'DaySeparator',
  UserMessage = 'UserMessage',
}

function MessageList({ messages }: Props) {
  const [width, setWidth] = useState(0)
  const [dataProvider, setDataProvider] = useState(new DataProvider((r1, r2) => r1 !== r2))
  const layoutProvider = useMemo(
    () =>
      new LayoutProvider(
        (index) => dataProvider.getDataForIndex(index)?.type || 1,
        (type, dim) => {
          dim.width = width
          dim.height = 44
          // console.log({ type, dim })
          // switch (type) {
          //   case ItemType.Section:
          //     dim.width = width
          //     dim.height = 30
          //     break
          //   case ItemType.Contact:
          //   case ItemType.Invite:
          //     dim.width = width
          //     dim.height = 74
          //     break
          //   default:
          //     break
          // }
        },
      ),
    [width, dataProvider],
  )

  useEffect(() => {
    setDataProvider((prevState) => {
      const data = map(messages, (item) => ({ type: ItemType.UserMessage, data: item }))
      return prevState.cloneWithRows(data)
    })
  }, [messages])

  const handleLayout = (event: any) => {
    setWidth(event.nativeEvent.layout.width)
  }

  const rowRenderer = (type: any, item: Item, index) => {
    const prevItem = dataProvider.getDataForIndex(index - 1) || {}
    const nextItem = dataProvider.getDataForIndex(index + 1) || {}

    switch (type) {
      case ItemType.UserMessage:
        return (
          <Item>
            <UserMessageItem
              message={item.data}
              nextMessage={nextItem.type === ItemType.UserMessage ? nextItem.data : null}
              prevMessage={prevItem.type === ItemType.UserMessage ? prevItem.data : null}
            />
          </Item>
        )

      //   case ItemType.Invite:
      //     return (
      //       <InviteItem
      //         invite={item.data}
      //         onInviteAccept={onInviteAccept}
      //         onInviteReject={onInviteReject}
      //       />
      //     )
      //   case ItemType.Contact:
      //     return <ContactItem contact={item.data} onConversationOpen={onConversationOpen} />
      default:
        return null
    }
  }

  if (isEmpty(dataProvider.getAllData())) {
    return <Column stretch onLayout={handleLayout} />
  }

  return (
    <Column stretch onLayout={handleLayout}>
      <List
        dataProvider={dataProvider}
        layoutProvider={layoutProvider}
        py={5}
        rowRenderer={rowRenderer}
      />
    </Column>
  )
}

export default MessageList

// import React, { useEffect, useMemo, useState } from 'react'

// import compact from 'lodash/compact'
// import concat from 'lodash/concat'
// import isEmpty from 'lodash/isEmpty'
// import map from 'lodash/map'

// import { Column } from 'components/ui'

// import ContactItem from './ContactItem'
// import InviteItem from './InviteItem'
// import SectionItem from './SectionItem'

// type Props = {
//   contacts: Api.Contact[]
//   invites: Api.Invite[]
//   onConversationOpen: (channel: Api.ChatChannel) => void
//   onInviteAccept: (invite: Api.Invite) => void
//   onInviteReject: (invite: Api.Invite) => void
// }

// type Item = {
//   type: ItemType
//   data: any
// }

// enum ItemType {
//   Contact = 'Contact',
//   Invite = 'Invite',
//   Section = 'Section',
// }

// function ContactList({
//   invites,
//   contacts,
//   onConversationOpen,
//   onInviteAccept,
//   onInviteReject,
// }: Props) {
//   const layoutProvider = useMemo(
//     () =>
//       new LayoutProvider(
//         (index) => dataProvider.getDataForIndex(index)?.type || 1,
//         (type, dim) => {
//           switch (type) {
//             case ItemType.Section:
//               dim.width = width
//               dim.height = 30
//               break
//             case ItemType.Contact:
//             case ItemType.Invite:
//               dim.width = width
//               dim.height = 74
//               break
//             default:
//               break
//           }
//         },
//       ),
//     [dataProvider, width],
//   )

//   useEffect(() => {
//     setDataProvider((prevState) => {
//       const cList = map(contacts, (item) => ({ type: ItemType.Contact, data: item }))
//       const iList = map(invites, (item) => ({ type: ItemType.Invite, data: item }))
//       const iSection = { type: ItemType.Section, data: 'Invitations' }
//       const cSection = { type: ItemType.Section, data: 'Contacts' }

//       const data = compact(
//         concat<Item | null>(
//           isEmpty(iList) ? null : iSection,
//           isEmpty(iList) ? null : iList,
//           isEmpty(iList) || isEmpty(cList) ? null : cSection,
//           cList,
//         ),
//       )

//       return prevState.cloneWithRows(data)
//     })
//   }, [invites, contacts])

// export default ContactList
