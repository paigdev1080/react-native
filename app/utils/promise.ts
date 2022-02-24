import reduce from 'lodash/reduce'

interface Handler<T> {
  (item: T, index: number): Promise<any>
}

function forEachPromise<T>(arr: undefined | T[], handler: Handler<T>) {
  return reduce(
    arr,
    (current: Promise<any>, item: T, index: number) => current.then(() => handler(item, index)),
    Promise.resolve(),
  )
}

function sleep(ms: number): Promise<any> {
  return new Promise<any>((resolve) => {
    setTimeout(resolve, ms)
  })
}

export default { forEachPromise, sleep }
