import React from 'react'
import { StackScreenProps } from '@react-navigation/stack'

import LockIcon from 'assets/images/icons/lock.svg'
import StopIcon from 'assets/images/icons/stop.svg'

import { useScopedI18n } from 'services/i18n'

import { SettingItem } from 'components/blocks'
import { Column } from 'components/ui'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onChangePIN?: () => void
  onOpenBlocked?: () => void
}

function PrivacyScreen({ onChangePIN, onOpenBlocked }: Props) {
  const s = useScopedI18n('screen.privacy')

  return (
    <Column py={3}>
      <SettingItem icon={<LockIcon />} title={s('button.changePIN')} onPress={onChangePIN} />
      <SettingItem icon={<StopIcon />} mt={1} title={s('button.blocked')} onPress={onOpenBlocked} />
    </Column>
  )
}

PrivacyScreen.defaultProps = {
  onChangePIN: undefined,
  onOpenBlocked: undefined,
}

export default PrivacyScreen
