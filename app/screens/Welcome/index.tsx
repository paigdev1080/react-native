import React, { useCallback, useState } from 'react'
import { LayoutChangeEvent } from 'react-native'

import {
  galleryItem1Image,
  galleryItem2Image,
  galleryItem3Image,
  galleryItem4Image,
  logoImage,
  startupcraftImage,
} from 'assets/images'

import { useApp } from 'services/app'
import { useScopedI18n } from 'services/i18n'
import { SafeAreaView } from 'services/safeArea'

import { Button, Column, Image, Link, Row, StatusBar, Text } from 'components/ui'

import { Background, Body, LogInIcon } from './styles'

interface Props {
  onSignIn: () => void
  onSignUp: () => void
}

function WelcomeScreen({ onSignIn, onSignUp }: Props) {
  const [width, setWidth] = useState(0)
  const s = useScopedI18n('screen.welcome')
  const { darkMode } = useApp()

  const galleryItemSize = width * (88 / 375) || 88

  const handleLayout = useCallback((event: LayoutChangeEvent) => {
    setWidth(event.nativeEvent.layout.width)
  }, [])

  return (
    <Column stretch onLayout={handleLayout}>
      <StatusBar barStyle="light-content" />

      <Background darkMode={darkMode} mt={-2} />

      <SafeAreaView top>
        <Column justifyBetween stretch>
          <Row px={6} py={2} alignCenter>
            <Image size={48} source={logoImage} />

            <Image
              height={23}
              ml={3}
              resizeMode={Image.resizeMode.contain}
              source={startupcraftImage}
              width={112}
            />
          </Row>

          <Body>
            <Column p={7}>
              <Text color="textSecondary" fontSize={4} mb={5} bold>
                {s('phrase.slogan')}
              </Text>

              <Text color="textNeutral" mb={6}>
                {s('phrase.description')}
              </Text>

              <Row mb={7}>
                <Image mr={3} size={galleryItemSize} source={galleryItem1Image} />
                <Image mr={3} size={galleryItemSize} source={galleryItem2Image} />
                <Image mr={3} size={galleryItemSize} source={galleryItem3Image} />
                <Image size={galleryItemSize} source={galleryItem4Image} />
              </Row>

              <Row alignCenter>
                <Button title={s('button.signUp')} stretch onPress={onSignUp} />

                <Link
                  rightIcon={({ tintColor }) => <LogInIcon tintColor={tintColor} />}
                  title={s('button.signIn')}
                  center
                  stretch
                  onPress={onSignIn}
                />
              </Row>
            </Column>
          </Body>
        </Column>
      </SafeAreaView>
    </Column>
  )
}

export default WelcomeScreen
