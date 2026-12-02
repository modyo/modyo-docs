import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { headingScrollOffset, SCROLL_OFFSET, setupSmoothScroll, type ScrollWindow } from './smooth-scroll.ts'

describe('headingScrollOffset', () => {
  it('matches the heading padding-top of production (navbar height + 1rem)', () => {
    assert.equal(headingScrollOffset(16), 80)
  })

  it('truncates like the router reading the computed padding', () => {
    assert.equal(headingScrollOffset(15.5), 77)
  })

  it('exposes the offset for the default root font size', () => {
    assert.equal(SCROLL_OFFSET, 80)
  })
})

describe('setupSmoothScroll', () => {
  it('takes over scroll restoration like vue-router', () => {
    const win: ScrollWindow = { history: { scrollRestoration: 'auto' } }
    setupSmoothScroll(win)

    assert.equal(win.history.scrollRestoration, 'manual')
  })

  it('does nothing when the browser has no scroll restoration', () => {
    const win: ScrollWindow = { history: {} }
    setupSmoothScroll(win)

    assert.deepEqual(win.history, {})
  })
})
