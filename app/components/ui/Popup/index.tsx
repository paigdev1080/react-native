import React, { useCallback, useState } from 'react'
import { Dimensions } from 'react-native'
import { pick } from '@styled-system/props'
import Modal from 'react-native-modal'
import { LayoutProps, SpaceProps } from 'styled-system'

import noop from 'lodash/noop'

import { Backdrop, Content, styles } from './styles'

const WINDOW_WIDTH = Dimensions.get('window').width

type Props = SpaceProps &
  LayoutProps & {
    backdropCloseDisabled?: boolean
    contentFullSizeThreshold?: number
    visible?: boolean
    onClose?: () => void
    children?: JSX.Element | JSX.Element[]
  }

function Popup({
  backdropCloseDisabled,
  contentFullSizeThreshold,
  children,
  visible,
  onClose,
  ...rest
}: Props) {
  const [contentFullSize, setContentFullSize] = useState(false)

  const handleContentLayout = useCallback(
    ({ nativeEvent }) => {
      if (contentFullSizeThreshold) {
        setContentFullSize(
          WINDOW_WIDTH - (nativeEvent?.layout?.width || 0) < contentFullSizeThreshold,
        )
      }
    },
    [contentFullSizeThreshold],
  )

  const handleBackdropPress = useCallback(() => {
    if (backdropCloseDisabled) return
    onClose?.()
  }, [backdropCloseDisabled, onClose])

  return (
    <Modal
      animationIn="fadeIn"
      animationOut="fadeOut"
      backdropOpacity={1.0}
      customBackdrop={<Backdrop onPress={handleBackdropPress} />}
      isVisible={visible}
      style={styles.modal}
    >
      <Content {...pick(rest)} fullSize={contentFullSize} onLayout={handleContentLayout}>
        {children}
      </Content>
    </Modal>
  )
}

Popup.defaultProps = {
  backdropCloseDisabled: false,
  children: undefined,
  contentFullSizeThreshold: 24,
  visible: false,
  onClose: noop,
}

export default Popup
