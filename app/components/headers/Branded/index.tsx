import React from 'react'

import { logoImage, startupcraftImage } from 'assets/images'

import { useApp } from 'services/app'
import { SafeAreaView } from 'services/safeArea'

import { Column, Image, Row, StatusBar } from 'components/ui'

function BrandedHeader() {
  const { darkMode } = useApp()

  return (
    <Column backgroundColor="background">
      <StatusBar barStyle={darkMode ? 'light-content' : 'dark-content'} />

      <SafeAreaView top>
        <Row height="66px" px={6} alignCenter borderBottom>
          <Image size={40} source={logoImage} tintColor="headerLogoIcon" />

          <Image
            height={20}
            ml={3}
            resizeMode={Image.resizeMode.contain}
            source={startupcraftImage}
            tintColor="headerLogoName"
            width={106}
          />
        </Row>
      </SafeAreaView>
    </Column>
  )
}

export default BrandedHeader
