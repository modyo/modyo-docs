import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import {
  createBrowserEnv,
  isLocalhost,
  register,
  unregisterAll,
  type BrowserLike,
  type InstallingWorkerLike,
  type RegistrationLike,
  type ResponseLike,
  type ServiceWorkerContainerLike,
  type ServiceWorkerEnv,
  type ServiceWorkerHooks,
} from './register-service-worker.ts'

function createRegistration(overrides: Partial<RegistrationLike> = {}): RegistrationLike & { unregistered: number } {
  const registration = {
    waiting: null,
    installing: null,
    onupdatefound: null,
    unregistered: 0,
    unregister: () => {
      registration.unregistered += 1
    },
    ...overrides,
  }
  return registration
}

interface ContainerOptions {
  registration?: RegistrationLike
  controller?: unknown
  registerError?: Error
  readyError?: Error
}

function createContainer(options: ContainerOptions = {}) {
  const registration = options.registration ?? createRegistration()
  const calls: string[] = []
  const container: ServiceWorkerContainerLike = {
    controller: options.controller ?? null,
    ready: options.readyError ? Promise.reject(options.readyError) : Promise.resolve(registration),
    register: async (url) => {
      calls.push(url)
      if (options.registerError) throw options.registerError
      return registration
    },
    getRegistrations: async () => [registration],
  }
  container.ready.catch(() => undefined)
  return { container, registration, calls }
}

function response(status: number, contentType: string | null): ResponseLike {
  return { status, headers: { get: (name) => (name === 'content-type' ? contentType : null) } }
}

function createEnv(container: ServiceWorkerContainerLike | undefined, overrides: Partial<ServiceWorkerEnv> = {}) {
  const fetched: string[] = []
  const env: ServiceWorkerEnv = {
    serviceWorker: container,
    hostname: 'docs.modyo.com',
    isOnline: () => true,
    windowLoaded: Promise.resolve(),
    fetch: async (url) => {
      fetched.push(url)
      return response(200, 'application/javascript')
    },
    ...overrides,
  }
  return { env, fetched }
}

function recordHooks() {
  const events: [string, unknown?][] = []
  const hooks: ServiceWorkerHooks = {
    ready: (registration) => events.push(['ready', registration]),
    cached: (registration) => events.push(['cached', registration]),
    updated: (registration) => events.push(['updated', registration]),
    offline: () => events.push(['offline']),
    error: (error) => events.push(['error', (error as Error).message]),
  }
  return { hooks, names: () => events.map(([name]) => name), events }
}

describe('isLocalhost', () => {
  it('recognizes local hosts', () => {
    assert.equal(isLocalhost('localhost'), true)
    assert.equal(isLocalhost('[::1]'), true)
    assert.equal(isLocalhost('127.0.0.1'), true)
    assert.equal(isLocalhost('127.10.250.3'), true)
  })

  it('rejects remote hosts', () => {
    assert.equal(isLocalhost('docs.modyo.com'), false)
    assert.equal(isLocalhost('127.0.0.256'), false)
  })
})

describe('register', () => {
  it('does nothing without service worker support', async () => {
    const { hooks, names } = recordHooks()
    const { env } = createEnv(undefined)

    await register('/service-worker.js', hooks, env)

    assert.deepEqual(names(), [])
  })

  it('waits for the window load before registering', async () => {
    const { container, calls } = createContainer()
    let loaded = () => {}
    const { env } = createEnv(container, { windowLoaded: new Promise<void>((resolve) => (loaded = resolve)) })

    const pending = register('/service-worker.js', {}, env)
    await Promise.resolve()
    assert.equal(calls.length, 0)

    loaded()
    await pending
    assert.equal(calls.length, 1)
  })

  it('registers the worker and reports when it is ready', async () => {
    const { container, registration, calls } = createContainer()
    const { hooks, events } = recordHooks()
    const { env, fetched } = createEnv(container)

    await register('/service-worker.js', hooks, env)

    assert.deepEqual(calls, ['/service-worker.js'])
    assert.deepEqual(fetched, [])
    assert.deepEqual(events, [['ready', registration]])
  })

  it('reports an update when a worker is already waiting', async () => {
    const registration = createRegistration({ waiting: { postMessage: () => undefined } })
    const { container } = createContainer({ registration })
    const { hooks, names } = recordHooks()
    const { env } = createEnv(container)

    await register('/service-worker.js', hooks, env)

    assert.deepEqual(names(), ['updated', 'ready'])
    assert.equal(registration.onupdatefound, null)
  })

  it('reports an update when a new worker installs under a controlled page', async () => {
    const installing: InstallingWorkerLike = { state: 'installing', onstatechange: null }
    const registration = createRegistration({ installing })
    const { container } = createContainer({ registration, controller: {} })
    const { hooks, names } = recordHooks()
    const { env } = createEnv(container)

    await register('/service-worker.js', hooks, env)
    registration.onupdatefound?.()
    installing.onstatechange?.()
    installing.state = 'installed'
    installing.onstatechange?.()

    assert.deepEqual(names(), ['ready', 'updated'])
  })

  it('reports cached content on the first install', async () => {
    const installing: InstallingWorkerLike = { state: 'installed', onstatechange: null }
    const registration = createRegistration({ installing })
    const { container } = createContainer({ registration })
    const { hooks, names } = recordHooks()
    const { env } = createEnv(container)

    await register('/service-worker.js', hooks, env)
    registration.onupdatefound?.()
    installing.onstatechange?.()

    assert.deepEqual(names(), ['ready', 'cached'])
  })

  it('ignores update notifications without an installing worker', async () => {
    const registration = createRegistration()
    const { container } = createContainer({ registration })
    const { hooks, names } = recordHooks()
    const { env } = createEnv(container)

    await register('/service-worker.js', hooks, env)
    registration.onupdatefound?.()

    assert.deepEqual(names(), ['ready'])
  })

  it('works without hooks', async () => {
    const installing: InstallingWorkerLike = { state: 'installed', onstatechange: null }
    const registration = createRegistration({ installing })
    const { container } = createContainer({ registration })
    const { env } = createEnv(container)

    await register('/service-worker.js', {}, env)
    registration.onupdatefound?.()
    installing.onstatechange?.()

    assert.equal(registration.unregistered, 0)
  })

  it('reports registration errors and the offline state', async () => {
    const { container } = createContainer({ registerError: new Error('boom') })
    const { hooks, events } = recordHooks()
    const { env } = createEnv(container, { isOnline: () => false })

    await register('/service-worker.js', hooks, env)

    assert.deepEqual(
      events.filter(([name]) => name !== 'ready'),
      [['offline'], ['error', 'boom']],
    )
  })

  it('reports errors while waiting for the active worker', async () => {
    const { container } = createContainer({ readyError: new Error('not ready') })
    const { hooks, events } = recordHooks()
    const { env } = createEnv(container)

    await register('/service-worker.js', hooks, env)

    assert.deepEqual(events.at(-1), ['error', 'not ready'])
  })

  describe('on localhost', () => {
    it('checks the worker before registering it', async () => {
      const { container, calls } = createContainer()
      const { hooks, names } = recordHooks()
      const { env, fetched } = createEnv(container, { hostname: 'localhost' })

      await register('/service-worker.js', hooks, env)

      assert.deepEqual(fetched, ['/service-worker.js'])
      assert.deepEqual(calls, ['/service-worker.js'])
      assert.deepEqual(names(), ['ready'])
    })

    it('unregisters when the worker is missing', async () => {
      const { container, registration, calls } = createContainer()
      const { hooks, events } = recordHooks()
      const { env } = createEnv(container, { hostname: 'localhost', fetch: async () => response(404, 'text/html') })

      await register('/service-worker.js', hooks, env)

      assert.equal(calls.length, 0)
      assert.equal(registration.unregistered, 1)
      assert.deepEqual(events[0], ['error', 'Service worker not found at /service-worker.js'])
    })

    it('unregisters when the worker is not javascript', async () => {
      const { container, registration } = createContainer()
      const { hooks, events } = recordHooks()
      const { env } = createEnv(container, { hostname: '127.0.0.1', fetch: async () => response(200, 'text/html') })

      await register('/service-worker.js', hooks, env)

      assert.equal(registration.unregistered, 1)
      assert.deepEqual(events[0], [
        'error',
        'Expected /service-worker.js to have javascript content-type, but received text/html',
      ])
    })

    it('unregisters when the response has no content type', async () => {
      const { container, registration } = createContainer()
      const { hooks, events } = recordHooks()
      const { env } = createEnv(container, { hostname: 'localhost', fetch: async () => response(200, null) })

      await register('/service-worker.js', hooks, env)

      assert.equal(registration.unregistered, 1)
      assert.match(String(events[0][1]), /but received null$/)
    })

    it('reports errors when unregistering fails', async () => {
      const { container } = createContainer({ readyError: new Error('no worker') })
      const { hooks, names } = recordHooks()
      const { env } = createEnv(container, { hostname: 'localhost', fetch: async () => response(404, null) })

      await register('/service-worker.js', hooks, env)

      assert.deepEqual(names(), ['error', 'error', 'error'])
    })

    it('reports fetch errors', async () => {
      const { container } = createContainer()
      const { hooks, events } = recordHooks()
      const { env } = createEnv(container, {
        hostname: 'localhost',
        fetch: async () => {
          throw new Error('offline')
        },
      })

      await register('/service-worker.js', hooks, env)

      assert.ok(events.some(([name, message]) => name === 'error' && message === 'offline'))
    })
  })
})

describe('unregisterAll', () => {
  it('does nothing without service worker support', async () => {
    assert.equal(await unregisterAll(undefined), undefined)
  })

  it('unregisters every worker registered on the origin', async () => {
    const first = createRegistration()
    const second = createRegistration()
    const { container } = createContainer()
    container.getRegistrations = async () => [first, second]

    await unregisterAll(container)

    assert.equal(first.unregistered, 1)
    assert.equal(second.unregistered, 1)
  })

  it('resolves when no worker is registered', async () => {
    const { container, registration } = createContainer()
    container.getRegistrations = async () => []

    await unregisterAll(container)

    assert.equal(registration.unregistered, 0)
  })
})

describe('createBrowserEnv', () => {
  function createBrowser(readyState: string) {
    const listeners: { type: string; listener: () => void; options: { once: boolean } }[] = []
    const fetched: string[] = []
    const container = createContainer().container
    const win: BrowserLike = {
      navigator: { serviceWorker: container, onLine: false },
      location: { hostname: 'docs.modyo.com' },
      document: { readyState },
      addEventListener: (type, listener, options) => listeners.push({ type, listener, options }),
      fetch: async (url) => {
        fetched.push(url)
        return response(200, 'text/javascript')
      },
    }
    return { win, listeners, fetched, container }
  }

  it('reads the browser state', async () => {
    const { win, fetched, container } = createBrowser('complete')
    const env = createBrowserEnv(win)

    assert.equal(env.serviceWorker, container)
    assert.equal(env.hostname, 'docs.modyo.com')
    assert.equal(env.isOnline(), false)
    assert.equal((await env.fetch('/service-worker.js')).status, 200)
    assert.deepEqual(fetched, ['/service-worker.js'])
  })

  it('resolves immediately when the window already loaded', async () => {
    const { win, listeners } = createBrowser('complete')

    await createBrowserEnv(win).windowLoaded

    assert.equal(listeners.length, 0)
  })

  it('waits for the load event otherwise', async () => {
    const { win, listeners } = createBrowser('interactive')
    let resolved = false
    createBrowserEnv(win).windowLoaded.then(() => (resolved = true))

    await Promise.resolve()
    assert.equal(resolved, false)
    assert.equal(listeners[0].type, 'load')
    assert.deepEqual(listeners[0].options, { once: true })

    listeners[0].listener()
    await Promise.resolve()
    assert.equal(resolved, true)
  })
})
