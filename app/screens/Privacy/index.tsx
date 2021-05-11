import React from 'react'
import { StackScreenProps } from '@react-navigation/stack'

import { lockFilledIcon, settingsBlockedIcon } from 'assets/images'

import { useScopedI18n } from 'services/i18n'

import { SettingItem } from 'components/blocks'
import { Icon, Row, ScrollView } from 'components/ui'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onChangePIN?: () => void
  onOpenBlocked?: () => void
}

function PrivacyScreen({ onChangePIN, onOpenBlocked }: Props) {
  const s = useScopedI18n('screen.privacy')

  return (
    <ScrollView>
      <SettingItem
        px={6}
        renderIcon={() => <Icon glyph={lockFilledIcon} size={20} tintColor="genericPrimary" />}
        title={s('button.changePIN')}
        onPress={onChangePIN}
      />
      <Row mx={6} my={3} borderTop />
      <SettingItem
        px={6}
        renderIcon={() => <Icon glyph={settingsBlockedIcon} size={20} />}
        title={s('button.blocked')}
        onPress={onOpenBlocked}
      />
    </ScrollView>
  )
}

PrivacyScreen.defaultProps = {
  onChangePIN: undefined,
  onOpenBlocked: undefined,
}

export default PrivacyScreen
