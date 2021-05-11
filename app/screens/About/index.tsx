import React from 'react'
import { StackScreenProps } from '@react-navigation/stack'

import { logoBorderlessSmallImage } from 'assets/images'

import { SettingItem } from 'components/blocks'
import { Column, Icon } from 'components/ui'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onAboutApp?: () => void
}

// TODO: localize
function AboutScreen({ onAboutApp }: Props) {
  return (
    <Column>
      <SettingItem
        renderIcon={() => <Icon glyph={logoBorderlessSmallImage} height={25} width={24} />}
        title="About Sappchat"
        onPress={onAboutApp}
      />
    </Column>
  )
}

AboutScreen.defaultProps = {
  onAboutApp: undefined,
}

export default AboutScreen
