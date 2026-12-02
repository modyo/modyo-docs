import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import {
  applyUpdate,
  createServiceWorkerHooks,
  createSignal,
  createUpdateEvent,
  setupServiceWorker,
  swUpdateEvent,
  teardownServiceWorker,
  UPDATE_POPUP,
  watchSignal,
  type Logger,
  type MessageChannelLike,
  type ServiceWorkerWindow,
  type UpdateEvent,
} from './service-worker.ts'
import type { RegistrationLike, ServiceWorkerContainerLike } from './register-service-worker.ts'

function createLogger() {
  const lines: unknown[][] = []
  const logger: Logger = {
    log: (...args) => lines.push(['log', ...args]),
    error: (...args) => lines.push(['error', ...args]),
  }
  return { logger, lines }
}

function createChannel(): MessageChannelLike {
  return { port1: { onmessage: null }, port2: { id: 'port2' } }
}

function createRegistration(waiting: RegistrationLike['waiting'] = null) {
  const registration: RegistrationLike = {
    waiting,
    installing: null,
    onupdatefound: null,
    unregister: () => undefined,
  }
  return { registration }
}

function createWaitingWorker(reply: { error: unknown }) {
  const messages: { message: unknown; transfer: unknown[] }[] = []
  let channel: MessageChannelLike | null = null
  const worker = {
    postMessage: (message: unknown, transfer: unknown[]) => {
      messages.push({ message, transfer })
      channel?.port1.onmessage?.({ data: reply })
    },
  }
  const channelFactory = () => {
    channel = createChannel()
    return channel
  }
  return { worker, messages, channelFactory }
}

describe('UPDATE_POPUP', () => {
  it('keeps the production texts', () => {
    assert.deepEqual(UPDATE_POPUP, { message: 'New content is available.', buttonText: 'Refresh' })
  })
})

describe('createSignal', () => {
  it('stores the value and notifies subscribers until they leave', () => {
    const signal = createSignal(0)
    const seen: number[] = []
    const unsubscribe = signal.subscribe((value) => seen.push(value))

    signal.set(1)
    unsubscribe()
    signal.set(2)

    assert.equal(signal.get(), 2)
    assert.deepEqual(seen, [1])
  })

  it('starts the shared update event empty', () => {
    assert.equal(swUpdateEvent.get(), null)
  })
})

describe('watchSignal', () => {
  it('delivers the current value and then every change until stopped', () => {
    const signal = createSignal('first')
    const seen: string[] = []

    const stop = watchSignal(signal, (value) => seen.push(value))
    signal.set('second')
    stop()
    signal.set('third')

    assert.deepEqual(seen, ['first', 'second'])
  })
})

describe('createUpdateEvent', () => {
  it('resolves right away without a waiting worker', async () => {
    const { logger, lines } = createLogger()
    const { registration } = createRegistration()

    assert.equal(await createUpdateEvent(registration, logger, createChannel).skipWaiting(), undefined)
    assert.deepEqual(lines, [])
  })

  it('asks the waiting worker to skip waiting through a message channel', async () => {
    const { logger, lines } = createLogger()
    const { worker, messages, channelFactory } = createWaitingWorker({ error: null })
    const { registration } = createRegistration(worker)

    assert.deepEqual(await createUpdateEvent(registration, logger, channelFactory).skipWaiting(), { error: null })
    assert.deepEqual(messages, [{ message: { type: 'skip-waiting' }, transfer: [{ id: 'port2' }] }])
    assert.deepEqual(lines, [
      ['log', '[vuepress:sw] Doing worker.skipWaiting().'],
      ['log', '[vuepress:sw] Done worker.skipWaiting().'],
    ])
  })

  it('rejects when the worker replies with an error', async () => {
    const { logger } = createLogger()
    const { worker, channelFactory } = createWaitingWorker({ error: 'failed' })
    const { registration } = createRegistration(worker)

    await assert.rejects(createUpdateEvent(registration, logger, channelFactory).skipWaiting(), (error) => error === 'failed')
  })
})

describe('createServiceWorkerHooks', () => {
  it('logs every lifecycle step like VuePress', () => {
    const { logger, lines } = createLogger()
    const hooks = createServiceWorkerHooks(createSignal<UpdateEvent | null>(null), logger, createChannel)
    const { registration } = createRegistration()
    const failure = new Error('boom')

    hooks.ready?.(registration)
    hooks.cached?.(registration)
    hooks.offline?.()
    hooks.error?.(failure)

    assert.deepEqual(lines, [
      ['log', '[vuepress:sw] Service worker is active.'],
      ['log', '[vuepress:sw] Content has been cached for offline use.'],
      ['log', '[vuepress:sw] No internet connection found. App is running in offline mode.'],
      ['error', '[vuepress:sw] Error during service worker registration:', failure],
    ])
  })

  it('publishes the update event when new content is waiting', async () => {
    const { logger, lines } = createLogger()
    const signal = createSignal<UpdateEvent | null>(null)
    const { worker, messages, channelFactory } = createWaitingWorker({ error: null })
    const { registration } = createRegistration(worker)

    createServiceWorkerHooks(signal, logger, channelFactory).updated?.(registration)

    assert.deepEqual(lines, [['log', '[vuepress:sw] Content updated.']])
    assert.deepEqual(await signal.get()?.skipWaiting(), { error: null })
    assert.deepEqual(messages, [{ message: { type: 'skip-waiting' }, transfer: [{ id: 'port2' }] }])
  })
})

describe('setupServiceWorker', () => {
  it('registers the worker under the site base and publishes updates', async () => {
    const { logger } = createLogger()
    const { worker } = createWaitingWorker({ error: null })
    const { registration } = createRegistration(worker)
    const registered: string[] = []
    const container: ServiceWorkerContainerLike = {
      controller: {},
      ready: Promise.resolve(registration),
      register: async (url) => {
        registered.push(url)
        return registration
      },
      getRegistrations: async () => [registration],
    }
    const channels: MessageChannelLike[] = []
    const win: ServiceWorkerWindow = {
      navigator: { serviceWorker: container, onLine: true },
      location: { hostname: 'docs.modyo.com' },
      document: { readyState: 'complete' },
      addEventListener: () => undefined,
      fetch: async () => ({ status: 200, headers: { get: () => 'text/javascript' } }),
      MessageChannel: class {
        port1 = { onmessage: null }
        port2 = {}
        constructor() {
          channels.push(this)
        }
      },
    }
    const signal = createSignal<UpdateEvent | null>(null)

    await setupServiceWorker(win, '/', logger, signal)
    const pending = signal.get()?.skipWaiting()
    channels[0].port1.onmessage?.({ data: { error: null } })

    assert.deepEqual(registered, ['/service-worker.js'])
    assert.deepEqual(await pending, { error: null })
  })

  it('uses the shared update event by default', async () => {
    const { logger } = createLogger()
    const win = {
      navigator: { onLine: true },
      location: { hostname: 'docs.modyo.com' },
      document: { readyState: 'complete' },
      addEventListener: () => undefined,
      fetch: async () => ({ status: 200, headers: { get: () => null } }),
      MessageChannel: class {
        port1 = { onmessage: null }
        port2 = {}
      },
    } satisfies ServiceWorkerWindow

    await setupServiceWorker(win, '/', logger)

    assert.equal(swUpdateEvent.get(), null)
  })
})

describe('teardownServiceWorker', () => {
  function createWindow(getRegistrations: ServiceWorkerContainerLike['getRegistrations'] | null): ServiceWorkerWindow {
    const container: ServiceWorkerContainerLike | undefined = getRegistrations
      ? {
          controller: null,
          ready: new Promise(() => undefined),
          register: async () => {
            throw new Error('unexpected register')
          },
          getRegistrations,
        }
      : undefined
    return {
      navigator: { serviceWorker: container, onLine: true },
      location: { hostname: 'localhost' },
      document: { readyState: 'complete' },
      addEventListener: () => undefined,
      fetch: async () => ({ status: 200, headers: { get: () => null } }),
      MessageChannel: class {
        port1 = { onmessage: null }
        port2 = {}
      },
    }
  }

  it('unregisters the workers left on the origin', async () => {
    const { logger, lines } = createLogger()
    let unregistered = 0
    const registration: RegistrationLike = {
      waiting: null,
      installing: null,
      onupdatefound: null,
      unregister: () => (unregistered += 1),
    }

    await teardownServiceWorker(createWindow(async () => [registration, registration]), logger)

    assert.equal(unregistered, 2)
    assert.deepEqual(lines, [])
  })

  it('does nothing without service worker support', async () => {
    const { logger, lines } = createLogger()

    await teardownServiceWorker(createWindow(null), logger)

    assert.deepEqual(lines, [])
  })

  it('logs when the workers cannot be listed', async () => {
    const { logger, lines } = createLogger()
    const failure = new Error('denied')

    await teardownServiceWorker(
      createWindow(async () => {
        throw failure
      }),
      logger,
    )

    assert.deepEqual(lines, [['error', '[vuepress:sw] Error during service worker unregistration:', failure]])
  })
})

describe('applyUpdate', () => {
  it('does nothing without a pending update', async () => {
    let reloads = 0
    await applyUpdate(createSignal<UpdateEvent | null>(null), () => (reloads += 1))

    assert.equal(reloads, 0)
  })

  it('activates the new worker, hides the popup and reloads', async () => {
    const steps: string[] = []
    const signal = createSignal<UpdateEvent | null>({
      skipWaiting: async () => {
        steps.push('skip-waiting')
      },
    })
    signal.subscribe((value) => steps.push(`signal ${value}`))

    await applyUpdate(signal, () => steps.push('reload'))

    assert.deepEqual(steps, ['signal null', 'skip-waiting', 'reload'])
    assert.equal(signal.get(), null)
  })
})
