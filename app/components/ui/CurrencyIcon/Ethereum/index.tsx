import React from 'react'
import { Path, Svg } from 'react-native-svg'

import { SizeProps } from '../utils'

type Props = SizeProps

function EthereumIcon({ size }: Props) {
  return (
    <Svg fill="none" height={size} viewBox="0.1 0 40.2 40" width={size}>
      <Path
        d="M40.2119 20C40.2119 31.0457 31.2576 40 20.2119 40C9.16622 40 0.211914 31.0457 0.211914 20C0.211914 8.9543 9.16622 0 20.2119 0C31.2576 0 40.2119 8.9543 40.2119 20Z"
        fill="white"
      />
      <Path
        d="M19.9528 23.7043L13.2554 20.5182L19.9528 32.2225L26.6504 20.5182L19.9528 23.7043Z"
        fill="#718BEC"
      />
      <Path
        d="M25.9212 18.1436L19.9529 7.77789L13.978 18.1556L19.9529 15.3212L25.9212 18.1436Z"
        fill="#718BEC"
      />
      <Path
        d="M14.4956 19.5002L19.9526 22.085L25.4188 19.4959L19.9526 16.9113L14.4956 19.5002Z"
        fill="#718BEC"
      />
    </Svg>
  )
}

EthereumIcon.defaultProps = {
  size: 32,
}

export default EthereumIcon
