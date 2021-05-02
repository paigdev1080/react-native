import React, { useMemo } from 'react'
import { StackHeaderProps } from '@react-navigation/stack'

import { SafeAreaView } from 'services/safeArea'

import { Row, StatusBar, Text } from 'components/ui'

import { ACCESSORY_WIDTH, BackArrowIcon, BackButton, Container } from './styles'

type Props = StackHeaderProps & {
  colorless?: boolean
  height?: number
  onBack?: () => void
}

function GenericHeader({ colorless, height, scene, onBack }: Props) {
  // TODO: add conditions for dark theme
  const barStyle = useMemo(() => (colorless ? 'dark-content' : 'light-content'), [colorless])
  const { options } = scene.descriptor

  return (
    <Container colorless={colorless}>
      <StatusBar barStyle={barStyle} />

      <SafeAreaView top>
        <Row height={height} px={5} alignCenter justifyBetween>
          <BackButton onPress={onBack}>
            <BackArrowIcon colorless={colorless} />
          </BackButton>
          {!!options.title && (
            <Text color="textContrast" fontSize={2} numberOfLines={1} bold>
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
  onBack: undefined,
}

export default GenericHeader
