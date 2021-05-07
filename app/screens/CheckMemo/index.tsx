import React, {
  ElementRef,
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react'
import { StackScreenProps } from '@react-navigation/stack'

import join from 'lodash/join'
import shuffle from 'lodash/shuffle'

import { MemoPhrase } from 'components/blocks'
import { Button, Column, ScrollView, Text } from 'components/ui'

import { ClearButton, TextInput } from './styles'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onFinish?: () => void
}

type Ref = {
  setLoading: (loading: boolean) => void
}

const memoValue = (words) => join(words, ' ')

// TODO: localize
// TODO: make variable names more clear
const CheckMemoScreen = forwardRef<Ref, Props>(({ route, onFinish }: Props, ref) => {
  const memoPhraseRef = useRef<ElementRef<typeof MemoPhrase>>(null)
  const [loading, setLoading] = useState(false)
  const [memo, setMemo] = useState<string[] | undefined>(undefined)
  const [inputValue, setInputValue] = useState('')

  useEffect(() => {
    if (!route?.params?.memo) return

    setMemo(shuffle(route.params.memo))
  }, [route])

  const handleMemoSelectionChange = useCallback((words) => {
    setInputValue(memoValue(words))
  }, [])

  const canFinish = useMemo(() => inputValue === memoValue(route?.params?.memo), [
    inputValue,
    route,
  ])

  useImperativeHandle(
    ref,
    () => ({
      setLoading,
    }),
    [],
  )

  return (
    <Column pb={5} stretch>
      <ScrollView contentContainerStyle={{ flex: 1 }} pt={5} px={5}>
        <Column alignCenter stretch>
          <TextInput editable={false} value={inputValue} />
          <MemoPhrase
            disabled={loading}
            mt={5}
            ref={memoPhraseRef}
            showIndices={false}
            words={memo}
            onSelectionChange={handleMemoSelectionChange}
          />
          <ClearButton disabled={loading} mt={5} onPress={memoPhraseRef.current?.clearSelection}>
            <Text color="textSuccess">Clear</Text>
          </ClearButton>
        </Column>
      </ScrollView>
      <Button
        disabled={!canFinish}
        loading={loading}
        mt={5}
        px={5}
        title="FINISH"
        onPress={onFinish}
      />
    </Column>
  )
})

CheckMemoScreen.defaultProps = {
  onFinish: undefined,
}

export default CheckMemoScreen
