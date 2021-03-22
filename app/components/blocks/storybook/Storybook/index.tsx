import React from 'react'

import { useExtraScrollHeight } from 'hooks'

import { KeyboardAwareScrollView } from 'components/ui'

type Props = {
  children: React.ReactNode
}

function Storybook({ children }: Props) {
  const { extraScrollHeight, onLayout } = useExtraScrollHeight()

  return (
    <KeyboardAwareScrollView extraScrollHeight={extraScrollHeight} onLayout={onLayout}>
      {children}
    </KeyboardAwareScrollView>
  )
}

export default Storybook
