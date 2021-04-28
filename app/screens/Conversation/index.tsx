import React from 'react'
import { StackScreenProps } from '@react-navigation/stack'
import KeyboardSpacer from 'react-native-keyboard-spacer'

import { invokeForPlatform } from 'services/picking'
import { SafeAreaView, useSafeAreaInsets } from 'services/safeArea'

import { MessageInput } from 'components/blocks'
import { Column, Row } from 'components/ui'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  // onConversationOpen: (channel: Api.ChatChannel) => void
  // onSearchUser: () => void
}

function ConversationScreen({ route }: Props) {
  const { bottom } = useSafeAreaInsets()

  const renderSpacer = () =>
    invokeForPlatform({
      ios: () => <KeyboardSpacer topSpacing={-bottom} />,
    })

  return (
    <Column justifyEnd stretch>
      <Column backgroundColor="backgroundAccent">
        <Row pb={5} pt={4} px={6}>
          <SafeAreaView bottom>
            <MessageInput />
          </SafeAreaView>
        </Row>

        {renderSpacer()}
      </Column>
    </Column>
  )
}

export default ConversationScreen

// import React, { Component } from 'react'
// import PT from 'prop-types'

// import { Query } from '@apollo/react-components'
// import { GatewayDest } from 'react-gateway'

// import assign from 'lodash/assign'
// import get from 'lodash/get'

// import PickingService from 'services/picking'
// import Utils from 'services/utils'

// import { createMessageUpdater, editMessageUpdater } from 'apollo/updaters'

// import { ApolloPropTypes, ReactNavigationPropTypes } from 'constants/propTypes'
// import { topLevel } from 'constants/routeNames'

// import LOAD_MESSAGES from 'graphql/queries/chat/moreMessages.graphql'

// import {
//   Container,
//   MessageList,
//   MessageListSkeleton,
//   Footer,
//   MessageInput,
//   KeyboardSpacer,
//   Text,
//   MessageSuggestionsContainer,
//   MessageSuggestions,
// } from './styles'

// class Channel extends Component {
//   state = {
//     messageForEdit: null,
//     messageForReply: null,
//   }

//   // eslint-disable-next-line
//   UNSAFE_componentWillReceiveProps(nextProps) {
//     if (this.props.channelId !== nextProps.channelId) {
//       this.setState({ messageForEdit: null, messageForReply: null })
//     }
//   }

//   handleMessageSend = content => {
//     const { viewer, channelQuery, onMessageCreate, onMessageEdit } = this.props
//     const { messageForEdit, messageForReply } = this.state

//     if (messageForEdit || messageForReply) {
//       this.setState({ messageForEdit: null, messageForReply: null })
//     }

//     if (messageForEdit) {
//       onMessageEdit({
//         variables: {
//           content,
//           id: messageForEdit.id,
//         },
//         optimisticResponse: editMessageUpdater.optimisticResponse({
//           message: { content },
//           eMessage: messageForEdit,
//         }),
//       })
//     } else {
//       onMessageCreate({
//         variables: assign(
//           {
//             channelId: channelQuery.channel.id,
//             content,
//           },
//           messageForReply && { replyToId: messageForReply.id },
//         ),
//         optimisticResponse: createMessageUpdater.optimisticResponse({
//           user: viewer,
//           message: { content },
//           rMessage: messageForReply,
//           channel: channelQuery.channel,
//         }),
//         update: createMessageUpdater.update,
//       })
//     }
//   }

//   handleMessageEdit = message => {
//     this.setState({ messageForEdit: message, messageForReply: null })
//   }

//   handleMessageReply = message => {
//     this.setState({ messageForEdit: null, messageForReply: message })
//   }

//   handleInputCancel = () => {
//     this.setState({ messageForEdit: null, messageForReply: null })
//   }

//   handleMessageSenderShow = message => {
//     const { navigation } = this.props

//     navigation.navigate({
//       routeName: topLevel.userDetails,
//       params: {
//         userId: message.user.id,
//       },
//     })
//   }

//   renderMessageList = () => {
//     const { viewer, preferences, channelQuery, onMessagesRead } = this.props
//     const { messageForEdit } = this.state

//     if (channelQuery.loading || !channelQuery.channel) {
//       return <MessageListSkeleton />
//     }

//     return (
//       <Query
//         query={LOAD_MESSAGES}
//         variables={{ channelId: channelQuery.channel.id, first: 20 }}
//         fetchPolicy="cache-and-network"
//       >
//         {({ data, loading, networkStatus, error, fetchMore }) => {
//           if (Utils.Apollo.isLoading({ loading, data, networkStatus })) {
//             return <MessageListSkeleton />
//           }

//           if (error) return <Text>Error! ${error.message}</Text>

//           return (
//             <MessageList
//               viewer={viewer}
//               preferences={preferences}
//               channel={channelQuery.channel}
//               messages={data.moreMessages.messages}
//               accentedMessage={messageForEdit}
//               lastCursor={data.moreMessages.lastCursor}
//               onFetchMore={fetchMore}
//               onMessagesRead={onMessagesRead}
//               onMessageEdit={this.handleMessageEdit}
//               onMessageReply={this.handleMessageReply}
//               onMessageSenderShow={this.handleMessageSenderShow}
//             />
//           )
//         }}
//       </Query>
//     )
//   }

//   render() {
//     const { viewer, channelId, projectUsersQuery } = this.props
//     const { messageForEdit, messageForReply } = this.state

//     const mText = get(messageForEdit, 'content', '')

//     const spacerEl = PickingService.platformLazy({
//       ios: () => <KeyboardSpacer />,
//     })

//     return (
//       <Container>
//         {this.renderMessageList()}

//         <MessageSuggestionsContainer>
//           <GatewayDest
//             name="MessageSuggestions"
//             component={MessageSuggestions}
//           />
//         </MessageSuggestionsContainer>

//         <Footer>
//           <MessageInput
//             text={mText}
//             channelId={channelId}
//             viewerId={viewer.id}
//             users={get(projectUsersQuery, 'projectUsers', [])}
//             messageForEdit={messageForEdit}
//             messageForReply={messageForReply}
//             onInputCancel={this.handleInputCancel}
//             onSend={this.handleMessageSend}
//           />
//         </Footer>

//         {spacerEl}
//       </Container>
//     )
//   }
// }

// Channel.propTypes = {
//   channelId: PT.string.isRequired,
//   channelQuery: ApolloPropTypes.query.isRequired,
//   navigation: ReactNavigationPropTypes.navigation.isRequired,
//   preferences: PT.object.isRequired,
//   projectUsersQuery: ApolloPropTypes.query.isRequired,
//   viewer: PT.object.isRequired,
//   onMessageCreate: PT.func.isRequired,
//   onMessageEdit: PT.func.isRequired,
//   onMessagesRead: PT.func.isRequired,
// }

// export default Channel
