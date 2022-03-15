import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react'
import { KeyboardType, StyleProp, ViewStyle } from 'react-native'
import { pick } from '@styled-system/props'

import FieldBottom from 'components/ui/FieldBottom'
import { Row } from 'components/ui/View'

import Label from './Label'
import {
  Container,
  ContainerProps,
  Inner,
  Input,
  LeftAccessory,
  RightAccessory,
  Stack,
} from './styles'

type Props = ContainerProps & {
  autoCorrect?: boolean
  autoCapitalize?: string
  blurOnSubmit?: boolean
  disabled?: boolean
  error?: string
  errorHidden?: boolean
  keyboardType?: KeyboardType
  label?: string
  leftAccessory?: () => JSX.Element
  renderInput?: (any) => JSX.Element // TODO: temp 'any'
  returnKeyType?: string
  rightAccessory?: () => JSX.Element
  secureTextEntry?: boolean
  siblingAbove?: boolean
  siblingBelow?: boolean
  style?: StyleProp<ViewStyle>
  value?: string
  onChange?: (value: string) => void
}

export type Ref = {
  focus: () => void
  blur: () => void
}

const TextInput = forwardRef<Ref, Props>(
  (
    {
      autoCapitalize,
      autoCorrect,
      blurOnSubmit,
      disabled,
      error,
      errorHidden,
      keyboardType,
      label,
      leftAccessory,
      renderInput,
      returnKeyType,
      rightAccessory,
      secureTextEntry,
      siblingAbove,
      siblingBelow,
      style,
      onChange,
      value: propValue,
      ...restProps
    }: Props,
    ref,
  ) => {
    const [focused, setFocused] = useState(false)
    const [value, setValue] = useState(propValue)
    const inputRef = useRef<Ref>()

    const focus = useCallback(() => {
      if (!disabled) {
        inputRef.current?.focus()
      }
    }, [disabled])

    const blur = useCallback(() => {
      inputRef.current?.blur()
    }, [])

    useImperativeHandle(ref, () => ({ focus, blur }), [blur, focus])

    useEffect(() => {
      setValue(propValue)
    }, [propValue])

    const handleFocus = useCallback(() => {
      setFocused(true)
    }, [])

    const handleBlur = useCallback(() => {
      setFocused(false)
    }, [])

    const handleChange = useCallback(
      (nextValue) => {
        setValue(nextValue)
        onChange?.(nextValue)
      },
      [onChange],
    )

    // NOTE: quick and dirty
    const input = () => {
      if (renderInput) {
        return renderInput({
          value,
          onBlur: handleBlur,
          onChangeText: handleChange,
          onFocus: handleFocus,
        })
      }

      return (
        <Input
          autoCapitalize={autoCapitalize}
          autoCorrect={autoCorrect}
          blurOnSubmit={blurOnSubmit}
          disabled={disabled}
          error={!!error}
          keyboardType={keyboardType}
          ref={inputRef}
          returnKeyType={returnKeyType}
          secureTextEntry={secureTextEntry}
          value={value}
          onBlur={handleBlur}
          onChangeText={handleChange}
          onFocus={handleFocus}
        />
      )
    }
    // --

    return (
      <Container {...pick(restProps)} style={style} onPress={focus}>
        <Inner
          disabled={disabled}
          error={!!error}
          focused={focused}
          siblingAbove={siblingAbove}
          siblingBelow={siblingBelow}
        >
          {!!leftAccessory && <LeftAccessory>{leftAccessory()}</LeftAccessory>}

          <Stack>
            {label ? <Label active={!!(value || focused)} label={label} /> : null}
            <Row alignCenter stretch>
              {input()}
            </Row>
          </Stack>

          {!!rightAccessory && <RightAccessory>{rightAccessory()}</RightAccessory>}
        </Inner>

        <FieldBottom error={error} errorHidden={errorHidden} mt={3} />
      </Container>
    )
  },
)

TextInput.defaultProps = {
  autoCorrect: true,
  autoCapitalize: 'sentences',
  blurOnSubmit: true,
  disabled: undefined,
  error: undefined,
  errorHidden: undefined,
  keyboardType: 'default',
  label: '',
  leftAccessory: undefined,
  renderInput: undefined,
  returnKeyType: 'done',
  rightAccessory: undefined,
  secureTextEntry: undefined,
  siblingAbove: undefined,
  siblingBelow: undefined,
  style: undefined,
  value: '',
  onChange: undefined,
}

export default TextInput
