import numeral from 'numeral'

function durationComponents(duration: number) {
  let value = duration
  const minutes = Math.floor(value / 60000)
  value -= minutes * 60000
  const seconds = Math.floor(value / 1000)
  value -= seconds * 1000
  const centiSeconds = Math.floor(value / 10)

  return {
    minutes,
    seconds,
    centiSeconds,
  }
}

function mSS(duration: number) {
  const { minutes, seconds } = durationComponents(duration)
  return `${minutes}:${numeral(seconds).format('00')}`
}

export default { durationComponents, mSS }
