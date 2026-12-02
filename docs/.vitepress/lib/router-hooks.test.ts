import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { chainHook, hrefPathname, type RouterLike } from './router-hooks.ts'

describe('hrefPathname', () => {
  it('drops the search and hash', () => {
    assert.equal(hrefPathname('/es/platform/?q=1#intro'), '/es/platform/')
  })

  it('encodes the path the same way the router does', () => {
    assert.equal(hrefPathname('/es/página.html'), '/es/p%C3%A1gina.html')
  })
})

describe('chainHook', () => {
  it('installs the hook when the router has none', async () => {
    const router: RouterLike = { route: { path: '/' } }
    const calls: string[] = []
    chainHook(router, 'onBeforePageLoad', (href) => calls.push(href))

    await router.onBeforePageLoad?.('/es/')

    assert.deepEqual(calls, ['/es/'])
  })

  it('runs the previous hook first and keeps its result chain', async () => {
    const calls: string[] = []
    const router: RouterLike = { route: { path: '/' }, onBeforePageLoad: (href) => calls.push(`previous ${href}`) }
    chainHook(router, 'onBeforePageLoad', (href) => {
      calls.push(`next ${href}`)
      return 'done'
    })

    assert.equal(await router.onBeforePageLoad?.('/en/'), 'done')
    assert.deepEqual(calls, ['previous /en/', 'next /en/'])
  })

  it('stops when the previous hook cancels the navigation', async () => {
    const calls: string[] = []
    const router: RouterLike = { route: { path: '/' }, onBeforeRouteChange: async () => false }
    chainHook(router, 'onBeforeRouteChange', (href) => calls.push(href))

    assert.equal(await router.onBeforeRouteChange?.('/es/'), false)
    assert.deepEqual(calls, [])
  })

  it('keeps the deprecated onAfterRouteChanged hook', async () => {
    const calls: string[] = []
    const router: RouterLike = { route: { path: '/' }, onAfterRouteChanged: (href) => calls.push(`legacy ${href}`) }
    chainHook(router, 'onAfterRouteChange', (href) => calls.push(`next ${href}`))

    await router.onAfterRouteChange?.('/es/')

    assert.deepEqual(calls, ['legacy /es/', 'next /es/'])
  })

  it('prefers onAfterRouteChange over the deprecated hook', async () => {
    const calls: string[] = []
    const router: RouterLike = {
      route: { path: '/' },
      onAfterRouteChange: (href) => calls.push(`current ${href}`),
      onAfterRouteChanged: (href) => calls.push(`legacy ${href}`),
    }
    chainHook(router, 'onAfterRouteChange', (href) => calls.push(`next ${href}`))

    await router.onAfterRouteChange?.('/es/')

    assert.deepEqual(calls, ['current /es/', 'next /es/'])
  })
})
