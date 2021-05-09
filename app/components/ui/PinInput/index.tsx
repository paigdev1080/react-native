import React, { useState } from 'react'
import { pick } from '@styled-system/props'
import SmoothPinCodeInput from 'react-native-smooth-pincode-input'
import { MarginProps } from 'styled-system'

import { PIN_LENGTH } from 'constants/values'

import TextInput from 'components/ui/TextInput'

import { Mask, Placeholder } from './styles'

type Props = MarginProps & {
  disabled?: boolean
  error?: string
  label?: string
  leftAccessory?: () => JSX.Element
  rightAccessory?: () => JSX.Element
  value?: string
  onChange?: (value: string) => void
}

function PinInput({
  disabled,
  error,
  label,
  leftAccessory,
  rightAccessory,
  value,
  onChange,
  ...rest
}: Props) {
  const [placeholderPresented, setPlaceholderPresented] = useState(false)

  return (
    <TextInput
      {...pick(rest)}
      error={error}
      label={label}
      leftAccessory={leftAccessory}
      renderInput={({ value: inputValue, onBlur, onChangeText, onFocus }) => (
        <SmoothPinCodeInput
          cellSize={28}
          cellStyle={null}
          cellStyleFocused={null}
          codeLength={PIN_LENGTH}
          editable={!disabled}
          inputProps={{ caretHidden: false }}
          keyboardType="number-pad"
          mask={<Mask />}
          maskDelay={350}
          placeholder={placeholderPresented ? <Placeholder /> : null}
          textStyle={{ fontSize: 16, color: 'black' /* TEMP */ }}
          value={inputValue}
          password
          restrictToNumbers
          onBlur={() => {
            onBlur()
            setPlaceholderPresented(false)
          }}
          onFocus={() => {
            onFocus()
            setPlaceholderPresented(true)
          }}
          onTextChange={onChangeText}
        />
      )}
      rightAccessory={rightAccessory}
      value={value}
      onChange={onChange}
    />
  )
}

PinInput.defaultProps = {
  disabled: false,
  error: undefined,
  label: undefined,
  leftAccessory: undefined,
  rightAccessory: undefined,
  value: '',
  onChange: undefined,
}

export default PinInput
