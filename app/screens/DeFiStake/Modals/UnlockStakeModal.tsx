import React from 'react'
import Modal from 'react-native-modal'

import { accessImage, crossCircled2Icon } from 'assets/images'

import { useScopedI18n } from 'services/i18n'
import { SafeAreaView } from 'services/safeArea'

import { Button, Icon, Image, Text } from 'components/ui'

import { CloseButton, Content, Styles } from './styles'

type Props = {
  loading?: boolean
  visible?: boolean
  onAction?: () => void
  onClose?: () => void
}

function UnlockStakeModal({ loading, visible, onAction, onClose }: Props) {
  const s = useScopedI18n('screen.settings.deactivateModal')

  return (
    <Modal
      isVisible={visible}
      style={Styles.modal}
      useNativeDriver
      onBackdropPress={onClose}
      onModalHide={onClose}
    >
      <SafeAreaView style={Styles.safeArea} bottom top>
        <Content mx={6}>
          <CloseButton right={5} top={3} onPress={onClose}>
            <Icon glyph={crossCircled2Icon} size={20} />
          </CloseButton>
          <Text fontSize={3} numberOfLines={1} semiBold>
            Unlock Staking
          </Text>
          <Image mt={6} size={102} source={accessImage} />
          <Text mt={6} alignCenter>
            The unlock fee is non-refundable and cannot be changed after it is paid.
            <Text bold>You are about to stake 245 CAKE</Text>
          </Text>

          <Button
            loading={loading}
            mt={6}
            style={Styles.button}
            title="I agree"
            small
            tertiary
            onPress={onAction}
          />
        </Content>
      </SafeAreaView>
    </Modal>
  )
}

export default UnlockStakeModal
