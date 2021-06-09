import React from 'react'

import t from 'services/i18n'

import { Column, Text } from 'components/ui'

import { Description, OpacityButton, OverlayImage, PreviewCircle } from './styles'

const AppGuideScreenListItem = ({
  columnWidth,
  title,
  image,
  description,
  isWalletInstalled,
  onOpenUrl,
  index,
  listLength,
}) => (
  <Column width={columnWidth} justifyBetween stretch>
    <Column px={5} stretch>
      <Text color="textAppGuide" fontSize={24} mt={32} numberOfLines={2} alignCenter semiBold>
        {title}
      </Text>
    </Column>

    <Column mb={50} mt={50} alignCenter justifyCenter>
      <OverlayImage height={242} source={image} width={120} />
      <PreviewCircle />
    </Column>

    <Column justifyBetween={!isWalletInstalled} mb={!isWalletInstalled ? 28 : 32} stretch>
      <Description color="textAppGuide" fontSize={12} numberOfLines={5} px={5} alignCenter>
        {description}
      </Description>

      {!isWalletInstalled && index === listLength - 1 && (
        <OpacityButton onPress={onOpenUrl}>
          <Text color="textTertiary" fontSize={16} alignCenter semiBold>
            {t('screen.appGuide.button.downloadTrustWalletApp')}
          </Text>
        </OpacityButton>
      )}
    </Column>
  </Column>
)

export default AppGuideScreenListItem
