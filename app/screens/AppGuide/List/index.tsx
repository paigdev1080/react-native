import React, { forwardRef, useCallback, useRef } from 'react'
import { Linking, Platform } from 'react-native'

import { APPSTORE_APP_URL, GOOGLE_APP_URL } from 'constants/values'

import { FlatList } from 'components/ui'

import Item from './Item'

type Props = {
  data: {
    title: string
    description: string
    image: string
  }[]
  columnWidth: number
  isWalletInstalled: boolean
  onLayout: (event: any) => void
  onViewableItemsChanged: ({ viewableItems: [{ index: number }] }) => void
}

const VIEWABILITY_CONFIG = { viewAreaCoveragePercentThreshold: 50 }

const AppGuideList = forwardRef<any, Props>(
  ({ data, columnWidth, isWalletInstalled, onViewableItemsChanged, ...props }, ref) => {
    const handleOpenUrl = useCallback(async () => {
      await Linking.openURL(
        Platform.select({
          ios: APPSTORE_APP_URL,
          android: GOOGLE_APP_URL,
        }) as string,
      )
    }, [])

    // incorrect naming
    const wrappedOnViewableItemsChanged = useRef(onViewableItemsChanged)

    return (
      <FlatList
        {...props}
        bounces={false}
        data={data}
        ref={ref}
        renderItem={({ item, index }) => {
          const { id, title, description, image } = item

          return (
            <Item
              columnWidth={columnWidth}
              description={description}
              image={image}
              index={index}
              isWalletInstalled={isWalletInstalled}
              key={id}
              listLength={data.length}
              title={title}
              onOpenUrl={handleOpenUrl}
            />
          )
        }}
        scrollEventThrottle={32}
        showsHorizontalScrollIndicator={false}
        viewabilityConfig={VIEWABILITY_CONFIG}
        horizontal
        pagingEnabled
        onViewableItemsChanged={wrappedOnViewableItemsChanged.current}
      />
    )
  },
)

export default AppGuideList
