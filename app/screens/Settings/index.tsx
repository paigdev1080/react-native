import React, { useEffect } from 'react'
import { useNavigation } from '@react-navigation/native'
import { StackScreenProps } from '@react-navigation/stack'

import { Column } from 'components/ui'

import { ProfileCard } from './styles'

type Props = StackScreenProps<Record<string, any | undefined>, string>

function SettingsScreen(props: Props) {
  const navigation = useNavigation()

  useEffect(() => {
    navigation.setOptions({
      renderBottomContent: () => <ProfileCard mx={4} />,
    })
  }, [navigation])

  return <Column stretch />
}

export default SettingsScreen
