import React from 'react'
import { useQuery } from '@apollo/client'
import { StackActions } from '@react-navigation/native'
import { StackHeaderProps } from '@react-navigation/stack'
import { useDebouncedCallback } from 'use-debounce/lib'

import { tickIcon } from 'assets/images'

import chatChannelQuery from 'graphql/queries/chat/channel.graphql'

import { useApp } from 'services/app'
import { SafeAreaView } from 'services/safeArea'

import { Column, HeaderButton, Icon, Row, StatusBar, Text } from 'components/ui'

import { BackButton, ButtonContainer, ChevronIcon, Container } from './styles'

type Props = StackHeaderProps & {
  channelId?: string
  scene: {
    route?: {
      params?: {
        channelId?: string
      }
    }
  }
  onSubmitForm?: () => void
}

function EditChannelInfoHeader({
  channelId: channelIdProp,
  scene,
  previous,
  navigation,
  onSubmitForm,
}: Props) {
  const { viewer } = useApp()

  const channelId = channelIdProp ?? scene.route?.params?.channelId

  const { data } = useQuery(chatChannelQuery, {
    variables: { channelId },
    skip: !channelId,
  })

  const debouncedGoBack = useDebouncedCallback(() => {
    if (navigation.isFocused() && navigation.canGoBack()) {
      navigation.dispatch({ ...StackActions.pop(), source: scene.route.key })
    }
  }, 50)

  if (!data || !viewer) {
    return (
      <Container>
        <StatusBar barStyle="light-content" />
        <SafeAreaView top>
          <Column height={56} pt={2} px={5} />
        </SafeAreaView>
      </Container>
    )
  }

  return (
    <Container>
      <StatusBar barStyle="light-content" />
      <SafeAreaView top>
        <Column height={56} pt={2} px={5} justifyCenter>
          <Row height={40} justifyCenter>
            <BackButton
              disabled={!previous}
              left={0}
              position="absolute"
              top={3}
              onPress={debouncedGoBack.callback}
            >
              {!!previous && <ChevronIcon mr={4} />}
            </BackButton>
            <Text color="textContrast" fontSize={3} lineHeight={22} numberOfLines={1} semiBold>
              Edit
            </Text>

            <ButtonContainer position="absolute" right={4} top={0}>
              <HeaderButton
                onPress={() => {
                  onSubmitForm?.()
                }}
              >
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
