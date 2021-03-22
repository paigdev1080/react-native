import identity from 'lodash/identity'
import pickBy from 'lodash/pickBy'

const pickExisting = (subject: Record<string, unknown>) => pickBy(subject, identity)

export default {
  pickExisting,
}
