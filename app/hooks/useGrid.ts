import { useCallback, useState } from 'react'

import { getSpace, useTheme } from 'services/theme'

import Utils from 'utils'

function useGrid({
  gap = 0,
  edge = 0,
  numColumns,
}: {
  gap?: number
  edge?: number
  numColumns: number
}) {
  const [columnWidth, setColumnWidth] = useState(0)
  const theme = useTheme()

  const onLayout = useCallback(
    (event: any) => {
      const containerWidth = event.nativeEvent.layout.width
      const gapValue = getSpace(gap)({ theme })
      const edgeValue = getSpace(edge)({ theme })
      const availableWidth = containerWidth - edgeValue * 2

      setColumnWidth(Utils.Presentational.getGridItemWidth(availableWidth, numColumns, gapValue))
    },
    [edge, gap, numColumns, theme],
  )

  return {
    columnWidth,
    onLayout,
  }
}

export default useGrid
