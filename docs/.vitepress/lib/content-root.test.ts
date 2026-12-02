import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { rootWithAttrs } from './content-root.ts'

describe('rootWithAttrs', () => {
  it('clones every child with the attributes and merged refs', () => {
    const calls: unknown[] = []
    const clone = (node: string, attrs: { class: string }, mergeRef: boolean) => {
      calls.push([node, attrs, mergeRef])
      return `${node}.${attrs.class}`
    }
    assert.deepEqual(rootWithAttrs(['page'], { class: 'theme-default-content' }, clone), ['page.theme-default-content'])
    assert.deepEqual(calls, [['page', { class: 'theme-default-content' }, true]])
  })

  it('returns an empty list without children', () => {
    assert.deepEqual(rootWithAttrs(undefined, {}, () => 'x'), [])
  })
})
