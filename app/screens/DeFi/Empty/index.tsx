import React from 'react'

import { emptyDeFiImage } from 'assets/images'

import { useScopedI18n } from 'services/i18n'

import { Button } from 'components/blocks'
import { Column, Image, StatusBar, Text } from 'components/ui'

type Props = {
  onPress?: () => void
}

function DeFiScreenEmptyState({ onPress }: Props) {
  const s = useScopedI18n('screen.defi')
  return (
    <Column px={5} alignCenter justifyCenter stretch>
      <StatusBar barStyle="dark-content" />

      <Image mt={6} size={110} source={emptyDeFiImage} />
      <Text color="textSecondary" fontSize={1} pt={6} alignCenter>
        {s('phrase.noCoins')}
        <Text medium>{s('phrase.stakeCoinsTitle')}</Text>
      </Text>
      <Button mt={6} title={s('button.stakeCoin')} width="100%" primary onPress={onPress} />
    </Column>
  )
}

export default DeFiScreenEmptyState
