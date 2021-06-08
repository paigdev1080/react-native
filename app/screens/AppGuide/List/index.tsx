import React, { forwardRef, useCallback } from 'react'
import { Linking, Platform } from 'react-native'

import { appGuideOvalImage } from 'assets/images'

import { APPSTORE_APP_URL, GOOGLE_APP_URL } from 'constants/values'

import t from 'services/i18n'

import { Description, OpacityButton, OverlayImage } from 'screens/AppGuide/styles'

import { Column, FlatList, Image, Text } from 'components/ui'

type Props = {
  data: {
    title: string
    description: string
    image: string
  }[]
  columnWidth: number
  isWalletInstalled: boolean
  onLayout: (event: any) => void
  onScroll: (event: any) => void
  onTouchEnd: () => void
  onTouchStart: () => void
}

const AppGuideList = forwardRef<any, Props>(
  ({ data, columnWidth, isWalletInstalled, ...restProps }, ref) => {
    const handleOpenUrl = useCallback(async () => {
      await Linking.openURL(Platform.OS === 'android' ? GOOGLE_APP_URL : APPSTORE_APP_URL)
    }, [])

    return (
      <FlatList
        ItemSeparatorComponent={() => (
          <Column alignCenter justifyCenter>
            <OverlayImage size={103} source={appGuideOvalImage} />
          </Column>
        )}
        data={data}
        ref={ref}
        renderItem={({ item, index }) => {
          const { id, title, description, image } = item

          return (
            <Column key={id} width={columnWidth} justifyBetween stretch>
              <Column px={5} stretch>
                <Text
                  color="textAppGuide"
                  fontSize={24}
                  mt={32}
                  numberOfLines={2}
                  alignCenter
                  semiBold
                >
                  {title}
                </Text>
              </Column>

              <Column mb={50} mt={50} alignCenter justifyCenter>
                <Image size={207} source={appGuideOvalImage} />
                <OverlayImage height={242} source={image} width={120} />
              </Column>

              <Column justifyBetween={!isWalletInstalled} mb={!isWalletInstalled ? 28 : 32} stretch>
                <Description
                  color="textAppGuide"
                  fontSize={12}
                  numberOfLines={5}
                  px={5}
                  alignCenter
                >
                  {description}
                </Description>

                {!isWalletInstalled && index === data.length - 1 && (
                  <OpacityButton onPress={handleOpenUrl}>
                    <Text color="textTertiary" fontSize={16} alignCenter semiBold>
                      {t('screen.appGuide.button.downloadTrustWalletApp')}
                    </Text>
                  </OpacityButton>
                )}
              </Column>
            </Column>
          )
        }}
        showsHorizontalScrollIndicator={false}
        horizontal
        {...restProps}
      />
    )
  },
)

export default AppGuideList
