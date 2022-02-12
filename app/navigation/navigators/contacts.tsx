import React, { useCallback } from 'react'
import { useNavigation } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'

import { Routes } from 'constants/navigation'

import t from 'services/i18n'

import { ContactsScreen } from 'screens'

import { TitledHeader } from 'components/headers'

const Stack = createStackNavigator()

function ContactsNavigator() {
  const navigation = useNavigation()

  const renderTitledHeader = useCallback((props) => <TitledHeader {...props} colorless />, [])

  const handleContactsSearchUser = useCallback(() => {
    navigation.navigate(Routes.UserSearch)
  }, [navigation])

  const handleContactsContactPress = useCallback(
    (contact: Api.Contact) => {
      navigation.navigate(Routes.UserProfile, {
        userId: contact?.user?.id,
      })
    },
    [navigation],
  )

  const handleContactsOpenConversation = useCallback(
    (channel: Api.ChatChannel) => {
      navigation.navigate(Routes.ConversationNavigator, {
        screen: Routes.Conversation,
        params: { channelId: channel?.id },
      })
    },
    [navigation],
  )

  return (
    <Stack.Navigator
      headerMode="screen"
      screenOptions={{
        header: renderTitledHeader,
      }}
    >
      <Stack.Screen
        name={Routes.Contacts}
        options={{
          title: t('screen.contacts.title'),
        }}
      >
        {(props) => (
          <ContactsScreen
            {...props}
            onContactPress={handleContactsContactPress}
            onOpenConversation={handleContactsOpenConversation}
            onSearchUser={handleContactsSearchUser}
          />
        )}
      </Stack.Screen>
    </Stack.Navigator>
  )
}

export default ContactsNavigator
