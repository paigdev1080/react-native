import React from 'react'
import numeral from 'numeral'
import Modal from 'react-native-modal'

import { accessImage, crossCircled2Icon } from 'assets/images'

import { Coin } from 'constants/enums'
import { SYSTEM_FEE } from 'constants/values'

import { SafeAreaView } from 'services/safeArea'

import { Icon, Image, Text } from 'components/ui'

import { ActionButton, CloseButton, Content, Styles } from './styles'

type Props = {
  amount?: number
  coin?: string
  visible?: boolean
  onAction?: () => void
  onClose?: () => void
}

function UnlockStakeModal({ amount, coin, visible, onAction, onClose }: Props) {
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
          <CloseButton pr={5} right={0} top={0} onPress={onClose}>
            <Icon glyph={crossCircled2Icon} size={20} />
          </CloseButton>
          <Text fontSize={4} numberOfLines={1} semiBold>
            Unlock Staking
          </Text>
          <Image mt={6} size={102} source={accessImage} />
          <Text mt={6} alignCenter semiBold>
            You are about to stake {numeral(amount).format('0.0000[00]')} {coin}. SappChat fee{' '}
            {numeral((amount ?? 0) * SYSTEM_FEE).format('0.0000[00]')} {coin}
          </Text>
          <Text mt={3} alignCenter>
            The unlock fee is non-refundable and cannot be changed after it is paid.{' '}
          </Text>
          <ActionButton mt={6} onPress={onAction}>
            <Text color="textContrast">I agree</Text>
          </ActionButton>
        </Content>
      </SafeAreaView>
    </Modal>
  )
}

UnlockStakeModal.defaultProps = {
  coin: Coin.CAKE,
}

export default UnlockStakeModal
