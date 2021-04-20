import React, { useMemo } from 'react'
import { StackHeaderProps } from '@react-navigation/stack'

import isFunction from 'lodash/isFunction'

import { SafeAreaView } from 'services/safeArea'

import { Column, Row, StatusBar, Text } from 'components/ui'

type Props = StackHeaderProps & {
  height?: number
  paddingHorizontal?: number | string
}

// TODO: type. somehow
function TitledHeader({ height, paddingHorizontal, scene }: Props) {
  const { title, rightAccessory } = useMemo(
    () => ({
      title: scene?.descriptor?.options?.title,
      rightAccessory: isFunction(scene?.descriptor?.options?.headerRightAccessory)
        ? scene?.descriptor?.options?.headerRightAccessory()
        : scene?.descriptor?.options?.headerRightAccessory,
    }),
    [scene],
  )

  return (
    <Column>
      <StatusBar />
      <SafeAreaView top>
        <Row height={height} px={paddingHorizontal} alignCenter justifyBetween>
          <Text fontSize={6} numberOfLines={1} semiBold stretch>
            {title}
          </Text>
          {rightAccessory}
        </Row>
      </SafeAreaView>
    </Column>
  )
}

TitledHeader.defaultProps = {
  height: 54,
  paddingHorizontal: 6,
}

export default TitledHeader
