import React from 'react'
import { useQuery } from '@apollo/client'
import { StackActions } from '@react-navigation/native'
import { StackHeaderProps } from '@react-navigation/stack'
import { themeGet } from '@styled-system/theme-get'
import { useTheme } from 'styled-components'
import { useDebouncedCallback } from 'use-debounce'

import BackArrowIcon from 'assets/images/icons/backArrow.svg'
import PencilIcon from 'assets/images/icons/pencil.svg'

import chatChannelQuery from 'graphql/queries/chat/channel.graphql'

import { useApp } from 'services/app'
import { SafeAreaView } from 'services/safeArea'

import Utils from 'utils'

import { Column, Row, StatusBar } from 'components/new/ui'

import { ActionButton } from './styles'

type Props = StackHeaderProps & {
  scene: {
    route?: {
      params?: {
        channelId?: string
      }
    }
    descriptor: {
      options: {
        // TODO: use these callbacks, render icons in the component
        onEdit?: () => void
        onOptions?: () => void
        // --
        renderAccessory?: (data: { tintColor: string; activeTintColor: string }) => Element
      }
    }
  }
  onGroupEdit?: (channelId?: string) => void
}

// TODO: rewrite it to unify accessories rendering
function GroupProfileHeader({ scene, navigation, onGroupEdit }: Props) {
  const theme = useTheme()
  const { options } = scene.descriptor

  const { viewer } = useApp()
  const channelId = scene.route.params?.channelId

  const { data: channelData } = useQuery(chatChannelQuery, {
    variables: { channelId },
    fetchPolicy: 'cache-and-network',
    skip: !channelId,
  })

  const isViewerAdmin = Utils.Chat.isUserAdmin(channelData?.channel, viewer)

  const debouncedGoBack = useDebouncedCallback(() => {
    if (navigation.isFocused() && navigation.canGoBack()) {
      navigation.dispatch({ ...StackActions.pop(), source: scene.route.key })
    }
  }, 50)

  return (
    <Column backgroundColor="primary">
      <StatusBar />
      <SafeAreaView top />

      <Row height="56px" fullWidth justifyBetween>
        <ActionButton pl="20px" onPress={debouncedGoBack}>
          <BackArrowIcon fill="text" />
        </ActionButton>
        <Row>
          {isViewerAdmin && (
            <ActionButton mr={5} onPress={() => onGroupEdit?.(channelId)}>
              <PencilIcon fill="text" />
            </ActionButton>
          )}
          {options.renderAccessory?.({
            tintColor: themeGet('colors.text')({ theme }),
            activeTintColor: themeGet('colors.accent')({ theme }),
          })}
        </Row>
      </Row>
    </Column>
  )
}

export default GroupProfileHeader
