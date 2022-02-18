import React, { useMemo } from 'react'
import { StackHeaderProps } from '@react-navigation/stack'

import { SafeAreaView } from 'services/safeArea'

import { Row, StatusBar, Text } from 'components/ui'

import { ACCESSORY_WIDTH, BackArrowIcon, BackButton, Container } from './styles'

type Props = StackHeaderProps & {
  colorless?: boolean
  height?: number
  // TODO: quick solution for header without back button
  hideBackButton?: boolean
  // --
  onBack?: () => void
}

function GenericHeader({ colorless, height, hideBackButton, scene, onBack }: Props) {
  // TODO: add conditions for dark theme
  const barStyle = useMemo(() => (colorless ? 'dark-content' : 'light-content'), [colorless])
  const { options } = scene.descriptor

  return (
    <Container colorless={colorless}>
      <StatusBar barStyle={barStyle} />

      <SafeAreaView top>
        <Row height={height} px={5} alignCenter justifyBetween>
          {hideBackButton ? (
            <Row width={ACCESSORY_WIDTH} noShrink />
          ) : (
            <BackButton onPress={onBack}>
              <BackArrowIcon colorless={colorless} />
            </BackButton>
          )}
          {!!options.title && (
            <Text color="textContrast" fontSize={2} numberOfLines={1} semiBold>
              {options.title}
            </Text>
          )}
          <Row width={ACCESSORY_WIDTH} noShrink />
        </Row>
      </SafeAreaView>
    </Container>
  )
}

GenericHeader.defaultProps = {
  colorless: false,
  height: 50,
  hideBackButton: false,
  onBack: undefined,
}

export default GenericHeader
