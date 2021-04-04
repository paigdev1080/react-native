import React, { useMemo } from 'react'
import { StackHeaderProps } from '@react-navigation/stack'

import { SafeAreaView } from 'services/safeArea'

import { Column, Row, StatusBar, Text } from 'components/ui'

import { BackArrowIcon, BackButton, Container } from './styles'

type Props = StackHeaderProps & {
  colorless?: boolean
  height?: number
  onBack?: () => void
}

function GenericHeader({ colorless, height, onBack }: Props) {
  // TODO: add conditions for dark theme
  const barStyle = useMemo(() => (colorless ? 'dark-content' : 'light-content'), [colorless])

  return (
    <Container colorless={colorless}>
      <StatusBar barStyle={barStyle} />
      <SafeAreaView top>
        <Row height={height} px={5} alignCenter>
          <BackButton onPress={onBack}>
            <BackArrowIcon colorless={colorless} />
          </BackButton>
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
