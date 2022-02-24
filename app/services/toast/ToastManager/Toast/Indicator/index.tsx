import React from 'react'

import ErrorMark from 'assets/images/toast/error.svg'
import InfoMark from 'assets/images/toast/info.svg'
import SuccessMark from 'assets/images/toast/success.svg'
import WarningMark from 'assets/images/toast/warning.svg'

type Props = {
  error?: boolean
  info?: boolean
  success?: boolean
}

function Indicator({ success, error, info }: Props) {
  if (error) return <ErrorMark />
  if (success) return <SuccessMark />
  if (info) return <InfoMark />
  return <WarningMark />
}

Indicator.defaultProps = {
  error: undefined,
  info: undefined,
  success: undefined,
}

export default Indicator
