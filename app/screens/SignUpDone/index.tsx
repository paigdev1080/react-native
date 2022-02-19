import React from 'react'
import { openInbox } from 'react-native-email-link'

import { useScopedI18n } from 'services/i18n'

import { Button, Column, Text } from 'components/ui'

function SignUpDoneScreen() {
  const s = useScopedI18n('screen.signUpDone')

  return (
    <Column p={5} justifyCenter stretch>
      <Text color="textSecondary" fontSize={5} semiBold>
        {s('phrase.thankYou.0')}
      </Text>

      <Text color="textSecondary" fontSize={5} mb={7} semiBold>
        {s('phrase.thankYou.1')}
      </Text>

      <Text mb={6}>{s('phrase.sentLink')}</Text>

      <Button title={s('button.openEmailApp')} onPress={openInbox} />
    </Column>
  )
}

export default SignUpDoneScreen
