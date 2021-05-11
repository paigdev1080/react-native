import React from 'react'
import { StackScreenProps } from '@react-navigation/stack'

import { settingsBlockedIcon } from 'assets/images'

import { useScopedI18n } from 'services/i18n'

import { SettingItem } from 'components/blocks'
import { Icon, ScrollView } from 'components/ui'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onOpenBlocked: () => void
}

function PrivacyScreen({ onOpenBlocked }: Props) {
  const s = useScopedI18n('screen.privacy')

  return (
    <ScrollView>
      <SettingItem
        px={6}
        renderIcon={() => <Icon glyph={settingsBlockedIcon} size={20} />}
        title={s('button.blocked')}
        onPress={onOpenBlocked}
      />
    </ScrollView>
  )
}

export default PrivacyScreen
