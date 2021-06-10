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
  onMomentumScrollEnd: () => void
  onScroll: (event: any) => void
  onScrollBeginDrag: () => void
}

const AppGuideList = forwardRef<any, Props>(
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
        showsHorizontalScrollIndicator={false}
        horizontal
        pagingEnabled
      />
    )
  },
)

export default AppGuideList
