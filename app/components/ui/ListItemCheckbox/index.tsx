import React from 'react'

import { checkmarkSmallIcon } from 'assets/images'

import Icon from 'components/ui/Icon'

import { Container, ContainerProps, Content } from './styles'

type Props = ContainerProps & {
  contentBackgroundColor?: string
}

function ListItemCheckbox({
  activeBorderColor,
  contentBackgroundColor,
  inactiveBorderColor,
  selected,
  size,
}: Props) {
  return (
    <Container
      activeBorderColor={activeBorderColor}
      inactiveBorderColor={inactiveBorderColor}
      selected={selected}
      size={size}
    >
      {selected && (
        <Content backgroundColor={contentBackgroundColor}>
          <Icon glyph={checkmarkSmallIcon} height={7} width={8} />
        </Content>
      )}
    </Container>
  )
}

ListItemCheckbox.defaultProps = {
  // eslint-disable-next-line react/default-props-match-prop-types
  activeBorderColor: 'genericControlSecondary',
  contentBackgroundColor: 'genericControlSecondary',
  // eslint-disable-next-line react/default-props-match-prop-types
  inactiveBorderColor: 'background',
  // eslint-disable-next-line react/default-props-match-prop-types
  size: 16,
}

export default ListItemCheckbox
