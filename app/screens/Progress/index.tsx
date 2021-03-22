import React from 'react'

import { useApp } from 'services/app'

import { Column, StatusBar } from 'components/ui'

import { Indicator } from './styles'

const ProgressScreen = () => {
  const { darkMode } = useApp()

  return (
    <Column backgroundColor="background" stretch>
      <StatusBar barStyle={darkMode ? 'light-content' : 'dark-content'} />
      <Indicator />
    </Column>
  )
}

export default ProgressScreen
