import { Duration } from 'luxon'

function mSS(duration: number) {
  return Duration.fromMillis(duration).toFormat('mm:ss')
}

export default { mSS }
