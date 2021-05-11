import React from 'react'
import { Circle, G, Path, Svg } from 'react-native-svg'

import { SizeProps } from '../utils'

type Props = SizeProps

function TronIcon({ size }: Props) {
  return (
    <Svg height={size} viewBox="0 0 256 256" width={size}>
      <G>
        <Circle cx="128" cy="128" fill="white" r="128" />
        <Path
          d="M788,1966l119,28,26,16.77L851.245,2125Zm10.8,7.72,101.808,24.7L860.5,2038.55Zm0,7.72,50.9,126.58L857,2044Zm106.436,18.52L923,2011l-54,26ZM924,2016l-68.128,93.56,7.713-63.29Z"
          stroke="#ff060a"
          strokeLinecap="round"
          strokeWidth={6.75}
          transform="translate(-728 -1909)"
        />
      </G>
    </Svg>
  )
}

TronIcon.defaultProps = {
  size: 32,
}

export default TronIcon
