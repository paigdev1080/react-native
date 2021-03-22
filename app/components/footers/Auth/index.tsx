import React from 'react'

import { useScopedI18n } from 'services/i18n'
import { SafeAreaView } from 'services/safeArea'

import { Column, Link, Row } from 'components/ui'

import { LinksSeparator } from './styles'

function AuthFooter() {
  const s = useScopedI18n('footer.auth')

  return (
    <Column backgroundColor="background" py={5} borderTop>
      <SafeAreaView bottom>
        <Row justifyCenter>
          <Link title={s('button.privacyPolicy')} neutral />
          <LinksSeparator />
          <Link title={s('button.termsOfUse')} neutral />
        </Row>
      </SafeAreaView>
    </Column>
  )
}

export default AuthFooter
