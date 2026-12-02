import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { setupProgress, type ProgressBar } from './progress.ts'
import type { RouterLike } from './router-hooks.ts'

function createProgress(): ProgressBar & { calls: unknown[] } {
  const calls: unknown[] = []
  return {
    calls,
    configure: (options) => calls.push(['configure', options]),
    start: () => calls.push('start'),
    done: () => calls.push('done'),
  }
}

function createRouter() {
  const router: RouterLike = { route: { path: '/' } }
  const navigate = async (href: string) => {
    await router.onBeforePageLoad?.(href)
    router.route.path = new URL(href, 'http://a.com').pathname
    await router.onAfterRouteChange?.(href)
  }
  return { router, navigate }
}

describe('setupProgress', () => {
  it('hides the spinner', () => {
    const progress = createProgress()
    setupProgress(createRouter().router, progress)

    assert.deepEqual(progress.calls, [['configure', { showSpinner: false }]])
  })

  it('does not start on the initial page load', async () => {
    const progress = createProgress()
    const { router, navigate } = createRouter()
    setupProgress(router, progress)
    progress.calls.length = 0

    await navigate('/es/')

    assert.deepEqual(progress.calls, ['done'])
  })

  it('starts and finishes when navigating to a page not loaded yet', async () => {
    const progress = createProgress()
    const { router, navigate } = createRouter()
    setupProgress(router, progress)
    await navigate('/es/')
    progress.calls.length = 0

    await navigate('/es/platform/#intro')

    assert.deepEqual(progress.calls, ['start', 'done'])
  })

  it('does not start for pages already loaded', async () => {
    const progress = createProgress()
    const { router, navigate } = createRouter()
    setupProgress(router, progress)
    await navigate('/es/')
    await navigate('/es/platform/')
    progress.calls.length = 0

    await navigate('/es/')

    assert.deepEqual(progress.calls, ['done'])
  })

  it('does not start when only the hash changes', async () => {
    const progress = createProgress()
    const { router, navigate } = createRouter()
    setupProgress(router, progress)
    await navigate('/es/')
    await navigate('/es/platform/')
    progress.calls.length = 0
    await router.onBeforePageLoad?.('/es/platform/#intro')

    assert.deepEqual(progress.calls, [])
  })

  it('keeps the bar running while a newer navigation is pending', async () => {
    const progress = createProgress()
    const { router, navigate } = createRouter()
    setupProgress(router, progress)
    await navigate('/es/')
    progress.calls.length = 0

    await router.onBeforePageLoad?.('/es/platform/')
    await router.onBeforePageLoad?.('/es/dynamic/')
    await router.onAfterRouteChange?.('/es/platform/')

    assert.deepEqual(progress.calls, ['start', 'start'])
  })
})
