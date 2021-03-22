import { AxiosResponse } from 'axios'

import isPlainObject from 'lodash/isPlainObject'
import isString from 'lodash/isString'
import join from 'lodash/join'
import map from 'lodash/map'

type Reason = {
  msg: string
  param: string
  value: string
}

function formatReason(reason: Reason) {
  return `${reason.msg}: "${reason.param}" - "${reason.value}"`
}

function formatErrorResponseMessage(response?: AxiosResponse) {
  const message = response?.data?.error?.message
  const reasons = message?.errors

  if (isString(message)) {
    return message
  }

  if (isPlainObject(message) && reasons) {
    return join(map(reasons, formatReason), '\n')
  }

  return null
}

export default {
  formatErrorResponseMessage,
}
