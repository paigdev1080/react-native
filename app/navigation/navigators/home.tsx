import { createStackNavigator } from '@react-navigation/stack'
import React from 'react'

import { Routes } from 'constants/navigation'

import t from 'services/i18n'
import { getColor, useTheme } from 'services/theme'

import { HomeScreen } from 'screens'

import { HeaderUserButton } from 'components/blocks'
import { MainHeader } from 'components/headers'
import { Column } from 'components/ui'

const Stack = createStackNavigator<HomeStackParamList>()

function HomeNavigator() {
  const theme = useTheme()

  return (
    <Column stretch>
      <Stack.Navigator
        headerMode="screen"
        screenOptions={{
          cardStyle: {
            backgroundColor: getColor('background')({ theme }),
          },
          header: (props) => <MainHeader {...props} />,
        }}
      >
        <Stack.Screen
          name={Routes.Home}
          options={{
            title: t('screen.home.title'),
            headerRight: ({ openMenu }) => <HeaderUserButton onPress={openMenu} />,
          }}
        >
          {() => <HomeScreen />}
        </Stack.Screen>
      </Stack.Navigator>
    </Column>
  )
}

export default HomeNavigator
