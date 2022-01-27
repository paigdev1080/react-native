import { FormApi } from 'final-form'
import { FieldMetaState } from 'react-final-form'

import first from 'lodash/first'
import reduce from 'lodash/reduce'
import set from 'lodash/set'

function getError(
  { dirty, touched, error, submitError, dirtySinceLastSubmit }: FieldMetaState<string>,
  checkDirty = false,
): string | null | undefined {
  const hasError: boolean =
    (touched || (checkDirty && dirty)) && (error || (submitError && !dirtySinceLastSubmit))

  return hasError ? first(error) : null
}

type GetErrorsOptions = {
  checkDirty?: boolean
}

function getFormErrors<Values>(
  form: FormApi<Values>,
  fields: Record<string, any>,
  options: GetErrorsOptions = {},
): { [field: string]: string } {
  return reduce(
    fields,
    (acc, field) => {
      const fieldState = form.getFieldState(field)

      if (fieldState) {
        const error = getError(fieldState as any, options.checkDirty)
        if (error) return set(acc, field, error)
      }

      return acc
    },
    {},
  )
}

export default {
  getError,
  getFormErrors,
}
