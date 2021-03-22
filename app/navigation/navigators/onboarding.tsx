import { useMutation } from '@apollo/client'
import { createStackNavigator } from '@react-navigation/stack'
import React, { useCallback } from 'react'

import completeOnboardingStepMutation from 'graphql/mutations/completeOnboardingStep.graphql'
import meQuery from 'graphql/queries/me.graphql'

import { Routes } from 'constants/navigation'
import { OnboardingStep } from 'constants/values'

import t from 'services/i18n'
import { getColor, useTheme } from 'services/theme'
import { showError } from 'services/toast'

import Utils from 'utils'

import { SetupProfileScreen } from 'screens'

import { BrandedHeader } from 'components/headers'

const Stack = createStackNavigator<OnboardingStackParamList>()

function OnboardingNavigator() {
  const theme = useTheme()
  const [completeOnboardingStep] = useMutation(completeOnboardingStepMutation, {
    refetchQueries: [{ query: meQuery }],
  })

  const handleSetupProfileScreenFinish = useCallback(async () => {
    try {
      await completeOnboardingStep({
        variables: { step: OnboardingStep.Profile },
      })
    } catch (error) {
      showError({
        title: t('common.toastMessage.error.title'),
        message: Utils.Error.formatMessage(error.message),
      })
    }
  }, [completeOnboardingStep])

  return (
    <>
      <Stack.Navigator
        headerMode="screen"
        screenOptions={{
          cardStyle: {
            backgroundColor: getColor('background')({ theme }),
          },
          header: () => <BrandedHeader />,
        }}
      >
        <Stack.Screen name={Routes.SetupProfile}>
          {(props) => <SetupProfileScreen {...props} onFinish={handleSetupProfileScreenFinish} />}
        </Stack.Screen>
      </Stack.Navigator>
    </>
  )
}

export default OnboardingNavigator
