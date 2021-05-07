import React, { forwardRef, useCallback, useEffect, useImperativeHandle, useState } from 'react'
import { pick } from '@styled-system/props'

import map from 'lodash/map'

import Utils from 'utils'
import string from 'utils/string'

import Item from './Item'
import { Container, ContainerProps } from './styles'

type Props = ContainerProps & {
  disabled?: boolean
  showIndices?: boolean
  words?: string[]
  wordsCount?: number
  onGenerateWords?: (words: string[]) => void
  onSelectionChange?: (words: string[]) => void
}

type Ref = {
  clearSelection: () => void
  refresh: () => void
}

const MemoPhrase = forwardRef<Ref, Props>(
  (
    {
      disabled,
      showIndices,
      words,
      wordsCount,
      onGenerateWords,
      onSelectionChange,
      ...rest
    }: Props,
    ref,
  ) => {
    const [currentWords, setCurrentWords] = useState<string[] | undefined>(undefined)
    const [selectedWords, setSelectedWords] = useState<string[]>([])
    const [selectedWordsSet, setSelectedWordsSet] = useState<Set<string>>(new Set())

    const generateWords = useCallback(() => {
      const newWords = Utils.String.randomWords(wordsCount)

      setCurrentWords(newWords)
      onGenerateWords?.(newWords)
    }, [wordsCount, onGenerateWords])

    const handleWordSelect = useCallback(
      (word) => () => {
        const newSelectedWords = [...selectedWords, word]
        setSelectedWords(newSelectedWords)

        selectedWordsSet.add(word)
        setSelectedWordsSet(new Set(selectedWordsSet))

        onSelectionChange?.(newSelectedWords)
      },
      [selectedWords, selectedWordsSet, onSelectionChange],
    )

    useEffect(() => {
      if (!words) {
        generateWords()
      } else {
        setCurrentWords(words)
      }
    }, [generateWords, words])

    useImperativeHandle(
      ref,
      () => ({
        clearSelection: () => {
          setSelectedWords([])
          setSelectedWordsSet(new Set<string>())
          onSelectionChange?.([] as string[])
        },
        refresh: generateWords,
      }),
      [generateWords, onSelectionChange],
    )

    return (
      <Container {...pick(rest)}>
        {map(currentWords, (word, index) => (
          <Item
            disabled={disabled}
            empty={selectedWordsSet.has(word)}
            index={showIndices ? index + 1 : undefined}
            key={word}
            m={2}
            word={word}
            onPress={handleWordSelect(word)}
          />
        ))}
      </Container>
    )
  },
)

MemoPhrase.defaultProps = {
  disabled: false,
  showIndices: true,
  words: undefined,
  wordsCount: 12,
  onGenerateWords: undefined,
  onSelectionChange: undefined,
}

export default MemoPhrase
