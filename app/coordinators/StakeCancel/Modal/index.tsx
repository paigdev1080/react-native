import React from 'react'
import Modal from 'react-native-modal'

import { accessImage, crossCircled2Icon } from 'assets/images'

import { SafeAreaView } from 'services/safeArea'

import { Icon, Image, Text } from 'components/ui'

import { ActionButton, CloseButton, Content, Styles } from './styles'

type Props = {
  visible?: boolean
  onAction?: () => void
  onClose?: () => void
}

// TODO: localize !!!!
function CancelStakeModal({ visible, onAction, onClose }: Props) {
  return (
    <Modal
      isVisible={visible}
      style={Styles.modal}
      useNativeDriver
      onBackdropPress={onClose}
      onModalHide={onClose}
    >
      <SafeAreaView style={Styles.safeArea} bottom top>
        <Content>
          <CloseButton pr={5} right={0} top={0} onPress={onClose}>
            <Icon glyph={crossCircled2Icon} size={20} />
          </CloseButton>
          <Text fontSize={3} numberOfLines={1} semiBold>
            Cancel Staking
          </Text>
          <Image mt={6} size={102} source={accessImage} />
          <Text mt={7} alignCenter>
            If you cancel the commission {'\n'}
            won&apos;t be returned.
          </Text>
          <ActionButton mt={8} onPress={onAction}>
            <Text color="textContrast">Cancel anyway</Text>
          </ActionButton>
        </Content>
      </SafeAreaView>
    </Modal>
  )
}

export default CancelStakeModal
