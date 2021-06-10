import React from 'react'

import t from 'services/i18n'

import { Column, Text } from 'components/ui'

import { Description, OpacityButton, OverlayImage, PreviewCircle, Title } from './styles'

type Props = {
  item?: any
  urlHidden?: boolean
  width?: number
  onOpenUrl?: () => void
}

function AppGuideScreenListItem({ item, urlHidden, width, onOpenUrl }: Props) {
  return (
    <Column pb={6} width={width} stretch>
      <Title color="textAppGuide" fontSize={6} numberOfLines={2} top={7} alignCenter semiBold>
        {item?.title}
      </Title>

      <Column mt={128} alignCenter justifyCenter>
        <OverlayImage source={item?.image} />
        <PreviewCircle />
      </Column>

      <Column mt={7} justifyBetween stretch>
        <Description color="textAppGuide" fontSize={0} numberOfLines={5} px={5} alignCenter>
          {item?.description}
        </Description>
        {!urlHidden && !!item?.url && !!item?.urlTitle && (
          <OpacityButton onPress={onOpenUrl}>
            <Text color="textTertiary" fontSize={2} alignCenter semiBold>
              {t('screen.appGuide.button.downloadTrustWalletApp')}
            </Text>
          </OpacityButton>
        )}
      </Column>
    </Column>
  )
}

export default AppGuideScreenListItem
