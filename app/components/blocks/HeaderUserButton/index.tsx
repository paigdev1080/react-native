import React from 'react'
import { TouchableOpacity } from 'react-native-gesture-handler'

import { useApp } from 'services/app'

import UserImage from 'components/blocks/UserImage'

function HeaderUserButton({ onPress }) {
  const { viewer } = useApp()

  return (
    <TouchableOpacity onPress={onPress}>
      <UserImage image={viewer?.profile?.avatar?.small?.url} size={32} />
    </TouchableOpacity>
  )
}

export default HeaderUserButton
