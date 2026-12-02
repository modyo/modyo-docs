import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { installPlugins, type PluginOptions, type PluginWindow } from './client-plugins.ts'
import type { RegistrationLike } from './register-service-worker.ts'
import type { RouterLike } from './router-hooks.ts'

function createOptions(overrides: Partial<PluginOptions> = {}) {
  const calls: unknown[] = []
  const registration: RegistrationLike = {
    waiting: null,
    installing: null,
    onupdatefound: null,
    unregister: () => calls.push('unregister'),
  }
  const win: PluginWindow = {
    history: { scrollRestoration: 'auto' },
    setTimeout: (_handler, timeout) => calls.push(['setTimeout', timeout]),
    addEventListener: (type: string) => calls.push(['listen', type]),
    navigator: {
      onLine: true,
      serviceWorker: {
        controller: null,
        ready: Promise.resolve(registration),
        register: async (url) => {
          calls.push(['register', url])
          return registration
        },
        getRegistrations: async () => [registration],
      },
    },
    location: { hostname: 'docs.modyo.com' },
    document: { readyState: 'complete' },
    fetch: async () => ({ status: 200, headers: { get: () => 'text/javascript' } }),
    MessageChannel: class {
      port1 = { onmessage: null }
      port2 = {}
    },
  }
  const options: PluginOptions = {
    browser: true,
    production: false,
    base: '/',
    win,
    progress: {
      configure: (settings) => calls.push(['configure', settings]),
      start: () => calls.push('start'),
      done: () => calls.push('done'),
    },
    createZoom: (selector) => {
      calls.push(['zoom', selector])
      return { detach: () => undefined }
    },
    logger: { log: (...args) => calls.push(['log', ...args]), error: (...args) => calls.push(['error', ...args]) },
    ...overrides,
  }
  return { options, calls, win }
}

async function flush() {
  await new Promise((resolve) => setImmediate(resolve))
}

describe('installPlugins', () => {
  it('does nothing while rendering on the server', async () => {
    const { options, calls, win } = createOptions({ production: true })
    const router: RouterLike = { route: { path: '/' } }

    installPlugins(router, { ...options, browser: false })
    await flush()

    assert.deepEqual(calls, [])
    assert.deepEqual(Object.keys(router), ['route'])
    assert.equal(win.history.scrollRestoration, 'auto')
  })

  it('wires the progress bar, the image zoom and the scroll handling in the browser', async () => {
    const { options, calls, win } = createOptions()
    const router: RouterLike = { route: { path: '/' } }

    installPlugins(router, options)
    await router.onBeforePageLoad?.('/es/')
    await router.onAfterRouteChange?.('/')
    await flush()

    assert.deepEqual(calls.filter((call) => call !== 'unregister'), [
      ['configure', { showSpinner: false }],
      ['listen', 'hashchange'],
      'done',
      ['setTimeout', 1000],
    ])
    assert.equal(win.history.scrollRestoration, 'manual')
  })

  it('unregisters the service workers left on the origin outside production', async () => {
    const { options, calls } = createOptions()

    installPlugins({ route: { path: '/' } }, options)
    await flush()

    assert.deepEqual(
      calls.filter((call) => call === 'unregister' || (Array.isArray(call) && call[0] === 'register')),
      ['unregister'],
    )
  })

  it('registers the service worker under the site base only in production', async () => {
    const { options, calls } = createOptions({ production: true, base: '/docs/' })

    installPlugins({ route: { path: '/' } }, options)
    await flush()

    assert.deepEqual(
      calls.filter((call) => call === 'unregister' || (Array.isArray(call) && (call[0] === 'register' || call[0] === 'log'))),
      [
        ['register', '/docs/service-worker.js'],
        ['log', '[vuepress:sw] Service worker is active.'],
      ],
    )
  })
})
