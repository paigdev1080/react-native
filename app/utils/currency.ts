import numeral from 'numeral'

type Format = 'short' | 'medium' | 'long' | string

const FORMAT_MIN_VALUE = 0.000001

function numeralFormat(value: Format) {
  if (value === 'short') {
    return '0,0.00'
  }
  if (value === 'medium') {
    return '0,0.00[00]'
  }
  if (value === 'long') {
    return '0,0.0000[00]'
  }

  return value
}

function format(value?: string | number, valueFormat: Format = 'short') {
  let valueNumber = Number(value)
  if (!valueNumber || valueNumber < FORMAT_MIN_VALUE) {
    valueNumber = 0
  }

  return numeral(valueNumber).format(numeralFormat(valueFormat))
}

export default {
  format,
}
