import React, { ReactNode } from 'react'
import { StackHeaderProps } from '@react-navigation/stack'
import { themeGet } from '@styled-system/theme-get'
import { useTheme } from 'styled-components'

import { SafeAreaView } from 'services/safeArea'

import { StatusBar } from 'components/new/ui'
import { Column, Row, Text } from 'components/ui'

type Props = StackHeaderProps & {
  scene: {
    descriptor: {
      options: {
        title?: string
        renderAccessory?: (data: { tintColor: string; activeTintColor: string }) => JSX.Element
        renderBottom?: () => ReactNode
      }
    }
  }
  extraHeight?: number | string
}

function TitledHeader({ scene, extraHeight }: Props) {
  const theme = useTheme()
  const { options } = scene.descriptor

  return (
    <Column bg="primary">
      <StatusBar />
      <SafeAreaView top />

      <Row height="56px" px={5} alignCenter>
        <Column justifyCenter stretch>
          <Text fontSize={3} numberOfLines={1} semiBold>
            {options.title}
          </Text>
        </Column>

        {!!options.renderAccessory && (
          <Column ml={4}>
            {options.renderAccessory({
              tintColor: themeGet('colors.text')({ theme }),
              activeTintColor: themeGet('colors.accent')({ theme }),
            })}
          </Column>
        )}
      </Row>

      {!!extraHeight && <Row height={extraHeight}>{options.renderBottom?.()}</Row>}
    </Column>
  )
}

export default TitledHeader
