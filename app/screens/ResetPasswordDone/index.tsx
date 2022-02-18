import React from 'react'
import { openInbox } from 'react-native-email-link'

import { useScopedI18n } from 'services/i18n'

import { Button, Column, Text } from 'components/ui'

function ResetPasswordDoneScreen() {
  const s = useScopedI18n('screen.resetPasswordDone')

  return (
    <Column p={5} justifyCenter stretch>
      <Text color="textSecondary" fontSize={5} semiBold>
        {s('phrase.almostDone.0')}
      </Text>

      <Text color="textSecondary" fontSize={5} mb={7} semiBold>
        {s('phrase.almostDone.1')}
      </Text>

      <Text mb={6}>{s('phrase.gotRequest')}</Text>

      <Button title={s('button.openEmailApp')} onPress={openInbox} />
    </Column>
  )
}

export default ResetPasswordDoneScreen
