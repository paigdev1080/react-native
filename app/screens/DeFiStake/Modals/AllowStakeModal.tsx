import React, { useCallback } from 'react'
import Modal from 'react-native-modal'

import { accessImage, crossCircled2Icon } from 'assets/images'

import { SafeAreaView } from 'services/safeArea'

import { Icon, Image, Text } from 'components/ui'

import { ActionButton, CloseButton, Content, Styles } from './styles'

type Props = {
  visible?: boolean
  onFinish?: (confirmation: boolean) => void
}

function AllowStakeModal({ visible, onFinish }: Props) {
  const handleClose = useCallback(
    (confirmation: boolean) => () => {
      onFinish?.(confirmation)
    },
    [onFinish],
  )

  return (
    <Modal
      isVisible={visible}
      style={Styles.modal}
      useNativeDriver
      onBackdropPress={handleClose(false)}
    >
      <SafeAreaView style={Styles.safeArea} bottom top>
        <Content mx={6}>
          <CloseButton pr={5} right={0} top={0} onPress={handleClose(false)}>
            <Icon glyph={crossCircled2Icon} size={20} />
          </CloseButton>
          <Text fontSize={4} numberOfLines={1} semiBold>
            Allow Staking
          </Text>
          <Image mt={6} size={102} source={accessImage} />
          <Text mt={6} alignCenter>
            In order to stake CAKE you need to grant access for CakeVault contract.{' '}
            <Text semiBold>Please wait until transaction is complete</Text>
          </Text>

          <ActionButton mt={6} onPress={handleClose(true)}>
            <Text color="textContrast">Allow</Text>
          </ActionButton>
        </Content>
      </SafeAreaView>
    </Modal>
  )
}

export default AllowStakeModal
