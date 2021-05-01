import React, { useMemo } from 'react'
import { pick } from '@styled-system/props'
import { SpaceProps } from 'styled-system'

import { useApp } from 'services/app'

import Utils from 'utils'

import { Text } from 'components/ui'

import { Container, FallbackIcon, FallbackLabelWrapper, Image } from './styles'

type Props = SpaceProps & {
  image?: string
  label?: string
  labelColorString?: string
  size?: number
}

function UserImage({ image, label, labelColorString, size, ...restProps }: Props) {
  const { darkMode } = useApp()

  const content = useMemo(() => {
    if (image) {
      return <Image image={image} />
    }

    if (label) {
      return (
        <FallbackLabelWrapper
          backgroundColor={Utils.String.stringToColor(labelColorString || label)}
        >
          <Text color="textContrast" fontSize={2} numberOfLines={1} bold>
            {(Utils.String.makeAcronym(label) || '').substring(0, 2)}
          </Text>
        </FallbackLabelWrapper>
      )
    }

    return <FallbackIcon darkMode={darkMode} />
  }, [darkMode, image, label, labelColorString])

  return (
    <Container {...pick(restProps)} noImage={!image} size={size}>
      {content}
    </Container>
  )
}

UserImage.defaultProps = {
  image: undefined,
  label: undefined,
  labelColorString: undefined,
  size: undefined,
}

export default UserImage
