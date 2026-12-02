import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { setupZoom, ZOOM_DELAY, ZOOM_SELECTOR, type ZoomWindow } from './zoom.ts'
import type { RouterLike } from './router-hooks.ts'

function createWindow() {
  const timers: { handler: () => void; timeout: number }[] = []
  const listeners: Record<string, () => void> = {}
  const win: ZoomWindow = {
    setTimeout: (handler, timeout) => timers.push({ handler, timeout }),
    addEventListener: (type, listener) => {
      listeners[type] = listener
    },
  }
  return { win, timers, listeners }
}

function createZoomFactory() {
  const zooms: { selector: string; detached: number }[] = []
  const createZoom = (selector: string) => {
    const zoom = { selector, detached: 0 }
    zooms.push(zoom)
    return { detach: () => (zoom.detached += 1) }
  }
  return { zooms, createZoom }
}

describe('setupZoom', () => {
  it('uses the VuePress selector and delay', () => {
    assert.equal(ZOOM_SELECTOR, '.theme-default-content :not(a) > img')
    assert.equal(ZOOM_DELAY, 1000)
  })

  it('attaches the zoom after every route change once the delay passes', async () => {
    const router: RouterLike = { route: { path: '/' } }
    const { win, timers } = createWindow()
    const { zooms, createZoom } = createZoomFactory()
    setupZoom(router, createZoom, win)

    await router.onAfterRouteChange?.('/es/')

    assert.equal(zooms.length, 0)
    assert.equal(timers[0].timeout, ZOOM_DELAY)
    timers[0].handler()
    assert.deepEqual(zooms, [{ selector: ZOOM_SELECTOR, detached: 0 }])
  })

  it('detaches the previous zoom before attaching a new one', async () => {
    const router: RouterLike = { route: { path: '/' } }
    const { win, timers } = createWindow()
    const { zooms, createZoom } = createZoomFactory()
    setupZoom(router, createZoom, win)

    await router.onAfterRouteChange?.('/es/')
    await router.onAfterRouteChange?.('/es/platform/')
    timers.forEach((timer) => timer.handler())

    assert.deepEqual(
      zooms.map((zoom) => zoom.detached),
      [1, 0],
    )
  })

  it('refreshes the zoom when only the hash changes', () => {
    const router: RouterLike = { route: { path: '/' } }
    const { win, timers, listeners } = createWindow()
    const { zooms, createZoom } = createZoomFactory()
    setupZoom(router, createZoom, win)

    listeners.hashchange()
    timers[0].handler()

    assert.equal(zooms.length, 1)
  })
})
