import React from 'react'
import Modal from 'react-native-modal'
import Video from 'react-native-video'

import { SafeAreaView } from 'services/safeArea'

import { Column } from 'components/ui'

import { Styles } from './styles'

type Props = {
  url?: string
  visible?: boolean
  onHide?: () => void
}

function VideoModal({ url, visible, onHide }: Props) {
  return (
    <Modal
      isVisible={visible}
      style={{ margin: 0 }}
      swipeDirection="down"
      onBackButtonPress={onHide}
      onSwipeComplete={onHide}
    >
      <SafeAreaView bottom top>
        <Column stretch>
          <Video source={{ uri: url }} style={Styles.video} controls />
        </Column>
      </SafeAreaView>
    </Modal>
  )
}

export default VideoModal
