import React from 'react'
import { pick } from '@styled-system/props'

import { plusIcon } from 'assets/images'

import { Icon, Text } from 'components/ui'

import { AddWalletContainer, ContainerProps } from './styles'

type Props = ContainerProps & {
  disabled?: boolean
  onPress?: () => void
}

function AddWalletListItem({ disabled, onPress, ...rest }: Props) {
  return (
    <AddWalletContainer {...pick(rest)} disabled={disabled} onPress={onPress}>
      <Icon glyph={plusIcon} size={17} />
      <Text color="textContrast" fontSize={2} mt={3} semiBold>
        Add Wallet
      </Text>
    </AddWalletContainer>
  )
}

export default AddWalletListItem
