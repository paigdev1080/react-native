import React, { useCallback, useState } from 'react'
import { useMutation } from '@apollo/client'

import upperCase from 'lodash/upperCase'

import { logoTitledImage } from 'assets/images'

import signInMutation from 'graphql/mutations/signIn.graphql'

import t, { useScopedI18n } from 'services/i18n'
import { SafeAreaView } from 'services/safeArea'
import { useUserInfo } from 'services/store/userInfo'
import { showError } from 'services/toast'

import Utils from 'utils'

import { Button, Column, Image, ScreenGradientBackground, StatusBar, Text } from 'components/ui'

import Modal from './SignInModal'
import { CreateAccountButton, LoginButton } from './styles'

interface Props {
  onSignInFinish?: (result: any) => void
  onSignUp?: () => void
}

function WelcomeScreen({ onSignInFinish, onSignUp }: Props) {
  const [loading, setLoading] = useState(false)
  const [modalVisible, setModalVisible] = useState(false)
  const s = useScopedI18n('screen.welcome')

  const [signIn] = useMutation(signInMutation)

  const { clearPIN, checkPIN, savePIN } = useUserInfo() // NOTE: temp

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

        onSignInFinish?.(response?.data?.signIn)
      } catch (error) {
        setLoading(false)
        showError({
          title: t('common.toastMessage.error.title'),
          message: Utils.Error.formatMessage(error.message),
        })
      }
    },
    [signIn, onSignInFinish],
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
          <LoginButton
            mt={5}
            onPress={() => {
              setModalVisible(true)
            }}
          >
            <Text color="background" semiBold>
              {upperCase(s('button.signIn'))}
            </Text>
          </LoginButton>

          {/* TEMP SHIT */}
          <Button
            title="Set"
            onPress={() => {
              savePIN('555555')
            }}
          />
          <Button
            title="Check Correct"
            onPress={async () => {
              console.log('check pin', await checkPIN('555555'))
            }}
          />
          <Button
            title="Check Incorrect"
            onPress={async () => {
              console.log('check pin', await checkPIN('66555'))
            }}
          />
          <Button
            title="Clear"
            onPress={() => {
              clearPIN()
            }}
          />
          {/* -- TEMP SHIT  */}
        </Column>
      </SafeAreaView>
      <Modal
        loading={loading}
        visible={modalVisible}
        onClose={() => {
          setModalVisible(false)
        }}
        onFinish={handleSignIn}
      />
    </Column>
  )
}

WelcomeScreen.defaultProps = {
  onSignInFinish: undefined,
  onSignUp: undefined,
}

export default WelcomeScreen
