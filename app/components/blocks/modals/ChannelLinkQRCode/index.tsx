import React, { useCallback, useRef } from 'react'
import { Share } from 'react-native'
import Modal from 'react-native-modal'
import QRCode from 'react-native-qrcode-svg'

import { useSafeAreaInsets } from 'services/safeArea'

import { Text } from 'components/ui'

import Styles, { ActionButton, CancelButton, Content } from './styles'

type Props = {
  link?: string
  visible?: boolean
  onHide?: () => void
}

// TODO: localize
function ChannelLinkQRCodeModal({ link, visible, onHide }: Props) {
  const qrCodeRef = useRef<any>()
  const insets = useSafeAreaInsets()

  const handleShare = useCallback(() => {
    qrCodeRef.current?.toDataURL((dataUrl) => {
      Share.share({
        message: 'Share SappChat channel QR code',
        url: `data:image/png;base64,${dataUrl}`,
      })
    })
  }, [])

  return (
    <Modal
      animationIn="slideInUp"
      animationOut="slideOutDown"
      backdropOpacity={0.1}
      isVisible={visible}
      style={Styles.modal}
      swipeDirection="down"
      onBackdropPress={onHide}
      onSwipeComplete={onHide}
    >
      <Content pb={insets.bottom} pt={5} px={5}>
        <Text fontSize={2} mb={5} semiBold>
          Invite by QR Code
        </Text>
        <QRCode
          getRef={(ref) => {
            qrCodeRef.current = ref
          }}
          size={184}
          value={link}
        />
        <Text color="textSecondary" mt={4} mx={3} alignCenter>
          Everyone on SappChat can scan this code to join your channel
        </Text>
        <ActionButton mt={5} onPress={handleShare}>
          <Text color="textContrast" fontSize={2} semiBold>
            Share by QR Code
          </Text>
        </ActionButton>
        <CancelButton my={5} onPress={onHide}>
          <Text fontSize={2} semiBold>
            Cancel
          </Text>
        </CancelButton>
      </Content>
    </Modal>
  )
}

export default ChannelLinkQRCodeModal
