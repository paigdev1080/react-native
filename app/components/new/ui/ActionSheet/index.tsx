import React, { useCallback, useRef } from 'react'
import Modal from 'react-native-modal'

import isNil from 'lodash/isNil'

import { SafeAreaView } from 'services/safeArea'

import FlatList from 'components/ui/FlatList'
import Text from 'components/ui/Text'
import { Column, Row } from 'components/ui/View'

import OptionItem from './OptionItem'
import Styles, { Content } from './styles'
import { Option, OptionId } from './types'

type Props = {
  options: Option[]
  scrollEnabled?: boolean
  title?: string
  visible?: boolean
  onClose?: (id?: OptionId) => void
  onSelect?: (id: OptionId) => void
}

function ActionSheet({ options, scrollEnabled, title, visible, onClose, onSelect }: Props) {
  const currentOptionRef = useRef<OptionId | undefined>()

  const handleClose = useCallback(() => {
    onClose?.()
  }, [onClose])

  const handleModalHide = useCallback(() => {
    if (isNil(currentOptionRef?.current)) return

    onSelect?.(currentOptionRef.current)
    // NOTE: clean option value on reopening Modal
    currentOptionRef.current = undefined
  }, [onSelect])

  const handleOptionPress = useCallback(
    (id: OptionId) => {
      currentOptionRef.current = id
      onClose?.(id)
    },
    [onClose],
  )

  const keyExtractor = useCallback((item) => item.id.toString(), [])

  const renderOption = useCallback(
    ({ item }) => <OptionItem item={item} onPress={handleOptionPress} />,
    [handleOptionPress],
  )

  return (
    <Modal
      backdropOpacity={0.2}
      isVisible={visible}
      style={Styles.modal}
      swipeDirection="down"
      propagateSwipe
      useNativeDriver
      onBackdropPress={handleClose}
      onModalHide={handleModalHide}
      onSwipeComplete={handleClose}
    >
      <Content>
        <Column backgroundColor="background">
          {!!title && (
            <Row justifyCenter>
              <Text fontSize={2} semiBold>
                {title}
              </Text>
            </Row>
          )}
          <FlatList
            data={options}
            keyExtractor={keyExtractor}
            pt={3}
            renderItem={renderOption}
            scrollEnabled={scrollEnabled}
          />
        </Column>
        <SafeAreaView bottom />
      </Content>
    </Modal>
  )
}

export default ActionSheet
