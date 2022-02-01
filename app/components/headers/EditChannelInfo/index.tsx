import React, { useCallback } from 'react'
import { StackActions } from '@react-navigation/native'
import { StackHeaderProps } from '@react-navigation/stack'
import { useDebouncedCallback } from 'use-debounce/lib'

import isFunction from 'lodash/isFunction'

import { tickIcon } from 'assets/images'

import { SafeAreaView } from 'services/safeArea'

import { Column, HeaderButton, Icon, Row, StatusBar, Text } from 'components/ui'

import { BackButton, ButtonContainer, ChevronIcon, Container } from './styles'

type Props = StackHeaderProps & {
  scene: {
    route?: {
      params?: {
        channelId?: string
      }
    }
    descriptor: {
      options: {
        onDone?: () => void
      }
    }
  }
}

function EditChannelInfoHeader({ scene, previous, navigation }: Props) {
  const debouncedGoBack = useDebouncedCallback(() => {
    if (navigation.isFocused() && navigation.canGoBack()) {
      navigation.dispatch({ ...StackActions.pop(), source: scene.route.key })
    }
  }, 50)

  const handleDone = useCallback(() => {
    if (!isFunction(scene?.descriptor?.options?.onDone)) {
      return
    }

    scene.descriptor.options.onDone()
  }, [scene])

  return (
    <Container>
      <StatusBar barStyle="light-content" />
      <SafeAreaView top>
        <Column height={56} pt={2} px={5} justifyCenter>
          <Row height={40} alignCenter justifyCenter>
            <BackButton
              disabled={!previous}
              left={0}
              position="absolute"
              top={4}
              onPress={debouncedGoBack.callback}
            >
              {!!previous && <ChevronIcon mr={4} />}
            </BackButton>
            <Text color="textContrast" fontSize={3} lineHeight={22} numberOfLines={1} semiBold>
              Edit
            </Text>

            <ButtonContainer position="absolute" right={3} top={1}>
              <HeaderButton onPress={handleDone}>
                <Icon glyph={tickIcon} size={20} tintColor="header.actionIcon.tintColor" />
              </HeaderButton>
            </ButtonContainer>
          </Row>
        </Column>
      </SafeAreaView>
    </Container>
  )
}

export default EditChannelInfoHeader
