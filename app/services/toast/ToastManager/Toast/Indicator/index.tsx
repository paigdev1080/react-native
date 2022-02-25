import React from 'react'

import ErrorMark from 'assets/images/toast/error.svg'
import InfoMark from 'assets/images/toast/info.svg'
import SuccessMark from 'assets/images/toast/success.svg'
import WarningMark from 'assets/images/toast/warning.svg'

type Props = {
  error?: boolean
  success?: boolean
  warning?: boolean
}

function Indicator({ success, error, warning }: Props) {
  if (error) return <ErrorMark />
  if (success) return <SuccessMark />
  if (warning) return <WarningMark />

  return <InfoMark />
}

Indicator.defaultProps = {
  error: undefined,
  success: undefined,
  warning: undefined,
}

export default Indicator
