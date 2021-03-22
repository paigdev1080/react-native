import { useCallback, useState } from 'react'
import { Dimensions } from 'react-native'

import { getPlatformOS } from 'services/picking'

function useExtraScrollHeight(inputOffset = 2) {
  const [extraScrollHeight, setExtraScrollHeight] = useState(0)

  const onLayout = useCallback(
    (event: any) => {
      if (getPlatformOS() !== 'ios') {
        return
      }

      event.target.measure(
        (x: number, y: number, width: number, height: number, pageX: number, pageY: number) => {
          const wHeight = Dimensions.get('window').height
          setExtraScrollHeight((wHeight - pageY - height) * -1 + inputOffset)
        },
      )
    },
    [inputOffset],
  )

  return {
    extraScrollHeight,
    onLayout,
  }
}

export default useExtraScrollHeight
