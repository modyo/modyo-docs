import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import {
  BACK_TO_TOP_THRESHOLD,
  debounce,
  getScrollTop,
  isPastThreshold,
  SCROLL_DEBOUNCE,
  watchScrollTop,
  type ScrollTarget,
  type Timers,
} from './back-to-top.ts'

function scrollSource(pageYOffset: number, documentTop: number, bodyTop: number) {
  return { pageYOffset, document: { documentElement: { scrollTop: documentTop }, body: { scrollTop: bodyTop } } }
}

function createTimers() {
  const pending = new Map<number, () => void>()
  let next = 0
  const timers: Timers = {
    setTimeout: (handler) => {
      next += 1
      pending.set(next, handler)
      return next
    },
    clearTimeout: (id) => {
      pending.delete(id as number)
    },
  }
  const flush = () => {
    const handlers = [...pending.values()]
    pending.clear()
    handlers.forEach((handler) => handler())
  }
  return { timers, pending, flush }
}

describe('back-to-top defaults', () => {
  it('keeps the plugin threshold and debounce', () => {
    assert.equal(BACK_TO_TOP_THRESHOLD, 300)
    assert.equal(SCROLL_DEBOUNCE, 100)
  })
})

describe('getScrollTop', () => {
  it('prefers pageYOffset', () => {
    assert.equal(getScrollTop(scrollSource(120, 50, 10)), 120)
  })

  it('falls back to the document element and then the body', () => {
    assert.equal(getScrollTop(scrollSource(0, 50, 10)), 50)
    assert.equal(getScrollTop(scrollSource(0, 0, 10)), 10)
  })

  it('returns zero at the top', () => {
    assert.equal(getScrollTop(scrollSource(0, 0, 0)), 0)
  })
})

describe('isPastThreshold', () => {
  it('shows only above the threshold', () => {
    assert.equal(isPastThreshold(301, 300), true)
    assert.equal(isPastThreshold(300, 300), false)
  })

  it('stays hidden before the first measure', () => {
    assert.equal(isPastThreshold(null, 300), false)
  })
})

describe('debounce', () => {
  it('runs once after the calls stop', () => {
    const { timers, pending, flush } = createTimers()
    let calls = 0
    const debounced = debounce(() => (calls += 1), 100, timers)

    debounced()
    debounced()
    debounced()

    assert.equal(pending.size, 1)
    flush()
    assert.equal(calls, 1)
  })

  it('schedules again after running', () => {
    const { timers, flush } = createTimers()
    let calls = 0
    const debounced = debounce(() => (calls += 1), 100, timers)

    debounced()
    flush()
    debounced()
    flush()

    assert.equal(calls, 2)
  })

  it('drops the pending call when cancelled', () => {
    const { timers, pending, flush } = createTimers()
    let calls = 0
    const debounced = debounce(() => (calls += 1), 100, timers)

    debounced.cancel()
    debounced()
    debounced.cancel()
    flush()

    assert.equal(pending.size, 0)
    assert.equal(calls, 0)
  })
})

describe('watchScrollTop', () => {
  function createTarget() {
    const { timers, pending, flush } = createTimers()
    const listeners = new Set<() => void>()
    const delays: number[] = []
    const target: ScrollTarget = {
      ...scrollSource(40, 0, 0),
      setTimeout: (handler, timeout) => {
        delays.push(timeout)
        return timers.setTimeout(handler, timeout)
      },
      clearTimeout: timers.clearTimeout,
      addEventListener: (_type, listener) => listeners.add(listener),
      removeEventListener: (_type, listener) => listeners.delete(listener),
    }
    const scroll = (top: number) => {
      target.pageYOffset = top
      listeners.forEach((listener) => listener())
    }
    return { target, listeners, pending, flush, scroll, delays }
  }

  it('measures right away and again after the scroll settles', () => {
    const { target, flush, scroll, delays } = createTarget()
    const seen: number[] = []

    watchScrollTop(target, (value) => seen.push(value))
    scroll(200)
    scroll(450)

    assert.deepEqual(seen, [40])
    flush()
    assert.deepEqual(seen, [40, 450])
    assert.deepEqual(delays, [SCROLL_DEBOUNCE, SCROLL_DEBOUNCE])
  })

  it('stops listening and drops the pending measure when disposed', () => {
    const { target, listeners, pending, flush, scroll } = createTarget()
    const seen: number[] = []

    const stop = watchScrollTop(target, (value) => seen.push(value))
    scroll(500)
    assert.equal(pending.size, 1)

    stop()
    scroll(600)
    flush()

    assert.equal(listeners.size, 0)
    assert.equal(pending.size, 0)
    assert.deepEqual(seen, [40])
  })
})
