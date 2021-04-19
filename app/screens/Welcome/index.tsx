import React from 'react'

import upperCase from 'lodash/upperCase'

import { logoTitledImage } from 'assets/images'

import { useScopedI18n } from 'services/i18n'
import { SafeAreaView } from 'services/safeArea'

import { Column, Image, ScreenGradientBackground, StatusBar, Text } from 'components/ui'

import { CreateAccountButton, LoginButton } from './styles'

interface Props {
  onSignIn: () => void
  onSignUp: () => void
}

function WelcomeScreen({ onSignIn, onSignUp }: Props) {
  const s = useScopedI18n('screen.welcome')

  return (
    <Column stretch>
      <StatusBar barStyle="light-content" />
      <ScreenGradientBackground />

      <SafeAreaView bottom top>
        <Column alignCenter justifyCenter stretch>
          <Image height={140} source={logoTitledImage} width={155} />
          <CreateAccountButton mt={11} onPress={onSignUp}>
            <Text semiBold>{upperCase(s('button.signUp'))}</Text>
          </CreateAccountButton>
          <LoginButton mt={5} onPress={onSignIn}>
            <Text color="background" semiBold>
              {upperCase(s('button.signIn'))}
            </Text>
          </LoginButton>
        </Column>
      </SafeAreaView>
    </Column>
  )
}

export default WelcomeScreen
