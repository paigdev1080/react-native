import filter from 'lodash/filter'
import forEach from 'lodash/forEach'

type Event = string
type Callback = (...args: any[]) => void
type Context = Record<string, unknown> | null

type Subscription = {
  event: Event
  callback: Callback
  context: Context
}

const EventBus = (() => {
  let subscriptions: Subscription[] = []

  return {
    on(event: Event, callback: Callback, context = null) {
      subscriptions.push({
        event,
        callback,
        context,
      })
    },

    off(event: Event) {
      subscriptions = filter(subscriptions, (subscription) => subscription.event !== event)
    },

    trigger(event: Event, ...args: any[]) {
      const eventSubscriptions = filter(
        subscriptions,
        (subscription) => subscription.event === event,
      )

      forEach(eventSubscriptions, ({ callback, context }) => {
        callback.call(context, ...args)
      })
    },
  }
})()

export default EventBus
