import React, { useCallback, useEffect, useState } from 'react'

import { CHAT_COMPOSER_MAX_HEIGHT, CHAT_COMPOSER_MIN_HEIGHT } from 'constants/values'

import { Row } from 'components/ui'

import Composer from './Composer'

type Props = {
  maxComposerHeight?: number
  minComposerHeight?: number
  value?: string
}

function MessageInput({
  value: propValue = '',
  minComposerHeight = CHAT_COMPOSER_MIN_HEIGHT,
  maxComposerHeight = CHAT_COMPOSER_MAX_HEIGHT,
}: Props) {
  const [value, setValue] = useState(propValue)

  useEffect(() => {
    setValue(propValue)
  }, [propValue])

  const handleComposerChangeValue = useCallback((nextValue) => {
    setValue(nextValue)
  }, [])

  return (
    <Row>
      <Composer
        maxHeight={maxComposerHeight}
        minHeight={minComposerHeight}
        value={value}
        onChangeValue={handleComposerChangeValue}
      />
    </Row>
  )
}

export default MessageInput
