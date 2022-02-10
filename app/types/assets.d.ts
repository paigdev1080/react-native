declare module '*.graphql'
declare module '*.jpg'
declare module '*.png'

declare module '*.svg' {
  import React from 'react'
  import { SvgProps } from 'react-native-svg'
  import { MarginProps } from 'styled-system'

  const content: React.FC<SvgProps & MarginProps>
  export default content
}
