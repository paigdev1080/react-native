import React, { ElementRef, useCallback, useEffect, useRef, useState } from 'react'
import { useMutation } from '@apollo/client'

import upperCase from 'lodash/upperCase'

import { logoTitledImage } from 'assets/images'

import signInMutation from 'graphql/mutations/signIn.graphql'

import t, { useScopedI18n } from 'services/i18n'
import { SafeAreaView } from 'services/safeArea'
import { useUserInfo } from 'services/store/userInfo'
import { showError } from 'services/toast'

import Utils from 'utils'

import { Column, Image, ScreenGradientBackground, StatusBar, Text } from 'components/ui'

import Modal from './SignInModal'
import { CreateAccountButton, LoginButton } from './styles'

interface Props {
  onSignInFinish?: (result: any) => void
  onSignUp?: () => void
}

function WelcomeScreen({ onSignInFinish, onSignUp }: Props) {
  const modalRef = useRef<ElementRef<typeof Modal>>(null)
  const [loading, setLoading] = useState(false)
  const [, setFix] = useState(0)
  const s = useScopedI18n('screen.welcome')

  useEffect(() => {
    // NOTE: hotfix for BottomSheet not exposing it's ref properly
    setFix(1)
    // --
  }, [])

  const [signIn] = useMutation(signInMutation)
  const { savePIN } = useUserInfo()

  const handleSignIn = useCallback(
    async (values) => {
      try {
        setLoading(true)

        const response = await signIn({
          variables: {
            login: values?.login,
            pin: values?.pin,
            withRefresh: true,
          },
        })

        modalRef.current?.hide()

        await savePIN(values?.pin)
        onSignInFinish?.(response?.data?.signIn)
      } catch (error) {
        setLoading(false)
        showError({
          title: t('common.toastMessage.error.title'),
          message: Utils.Error.formatMessage(error.message),
        })
      }
    },
    [savePIN, signIn, onSignInFinish],
  )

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
          <LoginButton mt={5} onPress={modalRef.current?.show}>
            <Text color="background" semiBold>
              {upperCase(s('button.signIn'))}
            </Text>
          </LoginButton>
        </Column>
      </SafeAreaView>
      <Modal loading={loading} ref={modalRef} onFinish={handleSignIn} />
    </Column>
  )
}

WelcomeScreen.defaultProps = {
  onSignInFinish: undefined,
  onSignUp: undefined,
}

export default WelcomeScreen
