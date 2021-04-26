import React, { useEffect } from 'react'
import { useNavigation } from '@react-navigation/native'
import { StackScreenProps } from '@react-navigation/stack'

import { searchIcon } from 'assets/images'

import { ChatList } from 'components/blocks'
import { HeaderButton, Icon, ScreenShadowContainer } from 'components/ui'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onSelect?: (user) => void
}

function ChatsScreen({ onSelect }: Props) {
  const navigation = useNavigation()

  useEffect(() => {
    navigation.setOptions({
      headerRightAccessory: (
        <HeaderButton>
          <Icon glyph={searchIcon} size={17} />
        </HeaderButton>
      ),
    })
  }, [navigation])

  return (
    <ScreenShadowContainer>
      <Column stretch>
        <WalletList p={5} wallets={data?.wallets || []} />
      </Column>

      <Footer p={5}>
        <Button title="Import" onPress={handleImport} />
      </Footer>
    </ScreenShadowContainer>
  )
}

ChatsScreen.defaultProps = {
  onSelect: undefined,
}

export default ChatsScreen
