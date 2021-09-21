import React from 'react'

import { emptyDeFiImage } from 'assets/images'

import { Image, StatusBar, Text } from 'components/ui'

import Button from '../Header/Button'
import { Container } from './styles'

const DeFiScreenEmptyState = () => (
  <Container px={8}>
    <StatusBar barStyle="dark-content" />

    <Image mt={6} size={110} source={emptyDeFiImage} />
    <Text color="textPrimary" fontSize={1} pb={5} pt={6} alignCenter>
      You don&apos;t have any coins staked yet. {'\n'}
      <Text bold>Let&apos;s stake something!</Text>
    </Text>
    <Button title="    + Stake Coin    " onPress={() => {}} />
  </Container>
)

export default DeFiScreenEmptyState
