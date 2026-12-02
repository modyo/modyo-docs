import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { escapeTitle, clearNotFoundTitle, withNotFoundTitle } from './not-found.ts'

describe('clearNotFoundTitle', () => {
  it('clears the 404 title so the page shows only the site title', () => {
    const page = { title: '404', isNotFound: true }
    clearNotFoundTitle(page)
    assert.equal(page.title, '')
  })
})

describe('escapeTitle', () => {
  it('escapes html characters', () => {
    assert.equal(escapeTitle('A & <B>'), 'A &amp; &lt;B&gt;')
  })
})

describe('withNotFoundTitle', () => {
  const html = '<head><title>404 | Modyo Docs</title></head>'

  it('uses the site title on the not found page', () => {
    assert.equal(withNotFoundTitle(html, { title: '404', isNotFound: true }, 'Modyo Docs'), '<head><title>Modyo Docs</title></head>')
  })

  it('keeps the html of the other pages', () => {
    assert.equal(withNotFoundTitle(html, { title: 'Plantillas' }, 'Modyo Docs'), html)
    assert.equal(withNotFoundTitle(html, undefined, 'Modyo Docs'), html)
  })
})
