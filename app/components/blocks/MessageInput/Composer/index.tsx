import React, { useCallback, useEffect, useRef, useState } from 'react'

import { Row } from 'components/ui'

import { Input, InputContainer } from './styles'

type Props = {
  maxHeight: number
  minHeight: number
  placeholder?: string
  value: string
  onChangeValue: (value: string) => void
  onHeightChange: (height: number) => void
}

function Composer({
  value,
  placeholder,
  minHeight,
  maxHeight,
  onChangeValue,
  onHeightChange,
}: Props) {
  const [height, setHeight] = useState(minHeight)

  const handleChangeText = useCallback(
    (nextText) => {
      onChangeValue(nextText)
    },
    [onChangeValue],
  )

  const handleContentSizeChange = useCallback(
    (event: any) => {
      const size = event.nativeEvent.contentSize
      const nextHeight = Math.max(minHeight, Math.min(maxHeight || 0, size.height))

      if (height !== nextHeight) {
        setHeight(nextHeight)
      }
    },
    [height, onHeightChange],
  )

  return (
    <Row stretch>
      <InputContainer px={3}>
        <Input
          height={height}
          pb={0}
          placeholder={placeholder}
          pt={0}
          singleLine={height === minHeight}
          value={value}
          onChangeText={handleChangeText}
          onContentSizeChange={handleContentSizeChange}
        />
      </InputContainer>
    </Row>
  )
}

Composer.defaultProps = {
  placeholder: 'Type something',
}

export default Composer

// import React, { Component, createRef } from 'react'
// import { TouchableOpacity } from 'react-native'
// import PT from 'prop-types'

// import { StyledPropTypes } from 'constants/propTypes'

// import {
//   Container,
//   Input,
//   AttachmentButton,
//   PhotoUploadActions,
//   Attachment,
//   AttachmentImage,
//   AttachmentDeleteIconContainer,
//   AttachmentDeleteIcon,
// } from './styles'

// class Composer extends Component {
//   state = {
//     accessGranted: false,
//   }

//   inputRef = createRef()

//   storeActionsRef = ref => {
//     this.actionsRef = ref
//   }

//   handlePress = () => {
//     const { onRequestAccess } = this.props
//     const { accessGranted } = this.state

//     if (!accessGranted) {
//       onRequestAccess({
//         onAllow: () => {
//           this.setState({ accessGranted: true }, () => {
//             this.inputRef.current.focus()
//           })
//         },
//       })
//     }
//   }

//   handleAttachmentPress = () => {
//     this.actionsRef.show()
//   }

//   renderAttachmentImage = () => {
//     const { previewAttachment, previewAttachmentUrl } = this.props

//     if (previewAttachmentUrl) {
//       return <AttachmentImage source={{ uri: previewAttachmentUrl }} />
//     }

//     return <AttachmentImage image={previewAttachment} />
//   }

//   render() {
//     const {
//       text,
//       composerHeight,
//       minComposerHeight,
//       placeholder,
//       hasAttachment,
//       previewAttachment,
//       previewAttachmentUrl,
//       variant,
//       onAttachmentPick,
//       onAttachmentDrop,
//     } = this.props
//     const { accessGranted } = this.state

//     const attachmentButtonEl = hasAttachment && (
//       <AttachmentButton variant={variant} onPress={this.handleAttachmentPress} />
//     )

//     const attachmentEl = (previewAttachment || previewAttachmentUrl) && (
//       <Attachment as={TouchableOpacity} onPress={onAttachmentDrop}>
//         {this.renderAttachmentImage()}

//         <AttachmentDeleteIconContainer>
//           <AttachmentDeleteIcon variant={variant} />
//         </AttachmentDeleteIconContainer>
//       </Attachment>
//     )

//     return (
//       <Container
//         onResponderGrant={this.handlePress}
//         onStartShouldSetResponderCapture={() => {
//           return !accessGranted
//         }}
//       >
//         {attachmentButtonEl}
//         {attachmentEl}

//         <PhotoUploadActions innerRef={this.storeActionsRef} onPhotoPick={onAttachmentPick} />
//       </Container>
//     )
//   }
// }

// Composer.propTypes = {
//   composerHeight: PT.number.isRequired,
//   hasAttachment: PT.bool.isRequired,
//   minComposerHeight: PT.number.isRequired,
//   placeholder: PT.string,
//   previewAttachment: PT.object,
//   previewAttachmentUrl: PT.string,
//   text: PT.string,
//   variant: StyledPropTypes.variant.isRequired,
//   onAttachmentDrop: PT.func.isRequired,
//   onAttachmentPick: PT.func.isRequired,
//   onInputSizeChange: PT.func.isRequired,
//   onInputTextChange: PT.func.isRequired,
//   onRequestAccess: PT.func.isRequired,
// }

// Composer.defaultProps = {
//   placeholder: 'Write something…',
//   previewAttachment: null,
//   previewAttachmentUrl: null,
//   text: '',
// }

// export { Composer }
