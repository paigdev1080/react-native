import React, { forwardRef, useCallback } from 'react'
import { Linking, Platform } from 'react-native'

import { APPSTORE_APP_URL, GOOGLE_APP_URL } from 'constants/values'

import { FlatList } from 'components/ui'

import Item from './Item'

type Ref = {
  scrollToIndex: ({ index }: { index: number }) => void
}

type Props = {
  data: {
    title: string
    description: string
    image: string
  }[]
  columnWidth: number
  isWalletInstalled?: boolean
  onLayout?: (event: any) => void
  onMomentumScrollEnd?: () => void
  onScroll?: (event: any) => void
  onScrollBeginDrag?: () => void
}

const AppGuideList = forwardRef<Ref, Props>(
  ({ data, columnWidth, isWalletInstalled, ...props }, ref) => {
    const handleOpenUrl = useCallback(async () => {
      await Linking.openURL(
        Platform.select({
          ios: APPSTORE_APP_URL,
          android: GOOGLE_APP_URL,
        }) as string,
      )
    }, [])

    return (
      <FlatList
        {...props}
        bounces={false}
        data={data}
        ref={ref}
        renderItem={({ item, index }) => (
          <Item
            {...item}
            columnWidth={columnWidth}
            index={index}
            isWalletInstalled={isWalletInstalled}
            key={item.id}
            listLength={data.length}
            onOpenUrl={handleOpenUrl}
          />
        )}
        showsHorizontalScrollIndicator={false}
        horizontal
        pagingEnabled
      />
    )
  },
)

export default AppGuideList
