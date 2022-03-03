import React from 'react'
import { useQuery } from '@apollo/client'
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet'
import { NavigationContainer } from '@react-navigation/native'
import { ThemeProvider } from 'styled-components/native'

import meQuery from 'graphql/queries/me.graphql'

import { LINKING } from 'constants/navigation'

import { AppProvider } from 'services/app'
import { useSession } from 'services/store/session'
import { useTheme } from 'services/store/ui'
import { setRef, ToastManager } from 'services/toast'

import {
  AudioRecorderCoordinator,
  ImageOptionsCoordinator,
  ImagePickerCoordinator,
} from 'coordinators'

import { ProgressScreen } from 'screens'

import RootNavigator from './navigators/root'

function Navigation() {
  const { authenticated } = useSession()
  const { theme } = useTheme()

  const { data, loading } = useQuery(meQuery, {
    skip: !authenticated,
    fetchPolicy: 'network-only',
  })

  const viewer = data?.me || null

  return (
    <ThemeProvider theme={theme}>
      <AppProvider darkMode={theme.dark} viewer={viewer}>
        <BottomSheetModalProvider>
          <NavigationContainer linking={LINKING} theme={theme?.navigation}>
            {loading ? <ProgressScreen /> : <RootNavigator />}

            <AudioRecorderCoordinator />
            <ImageOptionsCoordinator />
            <ImagePickerCoordinator />
          </NavigationContainer>
        </BottomSheetModalProvider>

        <ToastManager ref={setRef} topOffset={5} />
      </AppProvider>
    </ThemeProvider>
  )
}

export default Navigation
