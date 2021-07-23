import React from 'react'
import Modal from 'react-native-modal'

import { SafeAreaView } from 'services/safeArea'

import { Column } from 'components/ui'

import { CoverView, Image, Styles } from './styles'

type Props = {
  url?: string
  visible?: boolean
  onHide?: () => void
}

function ImageModal({ url, visible, onHide }: Props) {
  return (
    <Modal
      isVisible={visible}
      style={Styles.modal}
      swipeDirection={['down', 'up']}
      onBackButtonPress={onHide}
      onSwipeComplete={onHide}
    >
      <SafeAreaView bottom top>
        <Column stretch>
          <Image image={url} resizeMode={Image.resizeMode.contain} />
        </Column>
      </SafeAreaView>
      <CoverView onPress={onHide} />
    </Modal>
  )
}

export default ImageModal
