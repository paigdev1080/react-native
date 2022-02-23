// import React, { useCallback, useMemo } from 'react'
// import { useQuery } from '@apollo/client'
// import { StackActions } from '@react-navigation/native'
// import { StackHeaderProps } from '@react-navigation/stack'
// import { useDebouncedCallback } from 'use-debounce'

// import head from 'lodash/head'

// import { moreVerticalIcon } from 'assets/images'

// import chatChannelQuery from 'graphql/queries/chat/channel.graphql'

// import { Routes } from 'constants/navigation'
// import { ChatChannelKind } from 'constants/values'

// import { useApp } from 'services/app'
// import { SafeAreaView } from 'services/safeArea'

// import Utils from 'utils'

// import { UserImage } from 'components/blocks'
// import { Column, HeaderButton, Icon, Row, StatusBar, Text } from 'components/ui'

// import { BackButton, ChevronIcon, Container, Details } from './styles'

// type Props = StackHeaderProps & {
//   channelId?: string
//   scene: {
//     route?: {
//       params?: {
//         channelId?: string
//       }
//     }
//   }
// }

// function ConversationHeader({ channelId: channelIdProp, scene, previous, navigation }: Props) {
//   const { viewer } = useApp()

//   const channelId = channelIdProp ?? scene.route?.params?.channelId

//   const avatar = useMemo(
//     () => ({
//       image: isGroup ? data?.channel?.avatar?.medium?.url : user?.profile?.avatar?.medium?.url,
//       labelColorString: isGroup ? channelId : user?.id,
//     }),
//     [channelId, data, isGroup, user],
//   )

//   // TODO: refactor this. remove navigation, use callbacks instead
//   const handleProfile = useCallback(() => {
//     if (isGroup) {
//       navigation.navigate(Routes.UserGroupProfile, { channelId })
//     } else {
//       navigation.navigate(Routes.UserProfile, { channelId, userId: user?.id })
//     }
//   }, [channelId, isGroup, navigation, user])

//   if (!data || !viewer) {
//     return (
//       <Container>
//         <StatusBar barStyle="light-content" />
//         <SafeAreaView top>
//           <Column height={56} pt={2} px={5} />
//         </SafeAreaView>
//       </Container>
//     )
//   }

//   return (
//     <Container>
//       <StatusBar barStyle="light-content" />
//       <SafeAreaView top>
//         <Column height={56} pt={2} px={5} justifyCenter>
//           <Row height={40} alignCenter>
//             <Details ml={4} online={online}>
//               <Text color="textContrast" fontSize={4} lineHeight={22} numberOfLines={1} semiBold>
//                 {name}
//               </Text>
//               {/* TODO: temporary disabled */}
//               {/* {!isGroup && online && ( */}
//               {/*  <Text color="textContrast" fontSize={0} numberOfLines={1} medium> */}
//               {/*    online */}
//               {/*  </Text> */}
//               {/* )} */}
//             </Details>
//             <Row>
//               <HeaderButton onPress={handleProfile}>
//                 <Icon glyph={moreVerticalIcon} size={24} tintColor="header.actionIcon.tintColor" />
//               </HeaderButton>
//             </Row>
//           </Row>
//         </Column>
//       </SafeAreaView>
//     </Container>
//   )
// }

// export default ConversationHeader
