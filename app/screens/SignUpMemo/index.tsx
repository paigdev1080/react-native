import React, { ElementRef, useCallback, useRef, useState } from 'react'
import Clipboard from '@react-native-clipboard/clipboard'
import { StackScreenProps } from '@react-navigation/stack'

import join from 'lodash/join'

import { infoIcon } from 'assets/images'

import { showSuccess } from 'services/toast'

import { MemoPhrase } from 'components/blocks'
import { Button, Column, Icon, Row, ScrollView, Text } from 'components/ui'

import { ActionButton, InfoContainer } from './styles'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onFinish?: (memo: string[]) => void
}

// TODO: rename
// TODO: localize
function SignUpMemoScreen({ onFinish }: Props) {
  const memoPhraseRef = useRef<ElementRef<typeof MemoPhrase>>(null)
  const [memo, setMemo] = useState<string[] | undefined>(undefined)

  const handleCopy = useCallback(() => {
    if (!memo) return

    Clipboard.setString(join(memo, ' '))
    showSuccess({ title: 'Success', message: 'Your mnemonic phrase copied' })
  }, [memo])

  const handleFinish = useCallback(() => {
    if (!memo) return

    onFinish?.(memo)
  }, [memo, onFinish])

  return (
    <Column pb={5} stretch>
      <ScrollView contentContainerStyle={{ flex: 1 }} pt={5} px={5}>
        <Column alignCenter justifyBetween stretch>
          <Column>
            <Text color="textDescription" alignCenter>
              This is your mnemonic phrase to be used as login recovery
            </Text>
            <MemoPhrase mt={5} ref={memoPhraseRef} disabled onGenerateWords={setMemo} />
          </Column>

          <Column mt={5} alignCenter>
            <Row>
              <ActionButton onPress={memoPhraseRef.current?.refresh}>
                <Text color="textSuccess">Refresh</Text>
              </ActionButton>
              <ActionButton ml={6} onPress={handleCopy}>
                <Text color="textSuccess">Copy</Text>
              </ActionButton>
            </Row>
            <InfoContainer mt={4}>
              <Icon glyph={infoIcon} size={20} tintColor="textSuccess" />
              <Text color="textDescription" mt={3} alignCenter>
                Never share mnemonic phrase with anyone, store it securely!
              </Text>
            </InfoContainer>
          </Column>
        </Column>
      </ScrollView>
      <Button mt={5} px={5} title="CONTINUE" onPress={handleFinish} />
    </Column>
  )
}

SignUpMemoScreen.defaultProps = {
  onFinish: undefined,
}

export default SignUpMemoScreen
