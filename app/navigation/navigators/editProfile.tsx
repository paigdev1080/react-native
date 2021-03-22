import { createStackNavigator } from '@react-navigation/stack'
import React from 'react'

import { Routes } from 'constants/navigation'

import t from 'services/i18n'
import { getColor, useTheme } from 'services/theme'

import { EditProfileScreen } from 'screens'

import { MainHeader } from 'components/headers'

const Stack = createStackNavigator()

function EditProfileNavigator() {
  const theme = useTheme()

  return (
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
        name={Routes.EditProfile}
        options={{
          title: t('screen.editProfile.title'),
        }}
      >
        {() => <EditProfileScreen />}
      </Stack.Screen>
    </Stack.Navigator>
  )
}

export default EditProfileNavigator

// import i18n from 'i18n'

// import { ReviewsScreen } from 'screens/customer'

// import { MainHeader } from 'components/headers'

// function ReviewsNavigator() {
//   return (
//     <Stack.Navigator
//       headerMode="screen"
//       screenOptions={{
//         cardShadowEnabled: false,
//         header: (props) => {
//           return <MainHeader {...props} />
//         },
//       }}
//     >
//       <Stack.Screen
//         component={ReviewsScreen}
//         name={Routes.PrivatePolicy}
//         options={{
//           title: i18n.t('screen.reviewsCustomer.title'),
//           headerRight: () => {
//             return null
//           },
//         }}
//       />
//     </Stack.Navigator>
//   )
// }
