import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import type { LegacyThemeConfig } from './legacy-navigation.ts'
import { resolveLegacyState } from './theme-layout.ts'
import {
  dropdownAriaLabel,
  externalLinkAttrs,
  isExactNavLink,
  isInternalNavLink,
  isLastItemOfArray,
  navLinkTarget,
  resolveNav,
  resolveUserLinks,
} from './theme-nav.ts'

const legacy: LegacyThemeConfig = {
  locales: {
    '/en/': { lang: 'en', label: 'English', selectText: 'Languages', nav: [{ text: 'Platform', link: '/en/platform/' }], sidebar: {} },
    '/es/': { lang: 'es', label: 'Español', selectText: 'Lenguaje', nav: [{ text: 'Plataforma', link: '/es/platform/' }], sidebar: {} },
  },
  routes: ['/en/platform/', '/es/platform/', '/es/platform/only-es.html'],
}

function stateFor(relativePath: string, config: LegacyThemeConfig = legacy) {
  return resolveLegacyState({ relativePath, title: '', frontmatter: {} }, config)
}

describe('resolveNav', () => {
  it('appends the language dropdown staying on the same page', () => {
    assert.deepEqual(resolveNav(stateFor('es/platform/index.md')), [
      { text: 'Plataforma', link: '/es/platform/' },
      {
        text: 'Lenguaje',
        ariaLabel: 'Select language',
        items: [
          { text: 'English', link: '/en/platform/' },
          { text: 'Español', link: '/es/platform/' },
        ],
      },
    ])
  })

  it('falls back to the locale home when the translation does not exist', () => {
    const dropdown = resolveNav(stateFor('es/platform/only-es.md'))[1]
    assert.deepEqual(dropdown.items, [
      { text: 'English', link: '/en/' },
      { text: 'Español', link: '/es/platform/only-es.html' },
    ])
  })

  it('uses default texts when the locale does not define them', () => {
    const config: LegacyThemeConfig = {
      locales: {
        '/en/': { lang: 'en', label: '', ariaLabel: 'Pick', nav: [], sidebar: {} },
        '/es/': { lang: 'es', label: 'Español', nav: [], sidebar: {} },
      },
      routes: [],
    }
    assert.deepEqual(resolveNav(stateFor('en/index.md', config)), [
      { text: 'Languages', ariaLabel: 'Pick', items: [{ text: 'en', link: '/en/' }, { text: 'Español', link: '/es/' }] },
    ])
    assert.deepEqual(resolveNav(stateFor('fr/index.md', config))[0].text, 'Languages')
  })

  it('returns only the user nav with a single locale', () => {
    const config: LegacyThemeConfig = {
      locales: { '/es/': { lang: 'es', label: 'Español', nav: [{ text: 'A', link: '/es/a/' }], sidebar: {} } },
      routes: [],
    }
    assert.deepEqual(resolveNav(stateFor('es/index.md', config)), [{ text: 'A', link: '/es/a/' }])
    assert.deepEqual(resolveNav(stateFor('index.md', { locales: {}, routes: [] })), [])
  })
})

describe('resolveUserLinks', () => {
  it('resolves link types for items and sub items', () => {
    assert.deepEqual(resolveUserLinks([
      { text: 'A', link: '/a/' },
      { text: 'L', items: [{ text: 'B', link: '/b/' }] },
    ]), [
      { text: 'A', link: '/a/', type: 'link', items: [] },
      { text: 'L', type: 'links', items: [{ text: 'B', link: '/b/', type: 'link' }] },
    ])
    assert.deepEqual(resolveUserLinks(undefined), [])
  })
})

describe('nav link helpers', () => {
  it('ensures the html extension of the link', () => {
    assert.equal(navLinkTarget({ text: 'A', link: '/es/a' }), '/es/a.html')
    assert.equal(navLinkTarget({ text: 'A' }), '.html')
  })

  it('treats locale roots as exact links', () => {
    assert.equal(isExactNavLink('/es/', legacy.locales), true)
    assert.equal(isExactNavLink('/es/platform/', legacy.locales), false)
    assert.equal(isExactNavLink('/', undefined), true)
    assert.equal(isExactNavLink('/es/', undefined), false)
  })

  it('detects internal links', () => {
    assert.equal(isInternalNavLink('/es/'), true)
    assert.equal(isInternalNavLink('https://modyo.com'), false)
  })

  it('builds the external link attributes', () => {
    assert.deepEqual(externalLinkAttrs('https://modyo.com'), { target: '_blank', rel: 'noopener noreferrer' })
    assert.deepEqual(externalLinkAttrs('mailto:a@b.c'), { target: undefined, rel: undefined })
    assert.deepEqual(externalLinkAttrs('tel:123'), { target: undefined, rel: undefined })
  })

  it('detects the last item of an array', () => {
    const items = [{ text: 'a' }, { text: 'b' }]
    assert.equal(isLastItemOfArray(items[1], items), true)
    assert.equal(isLastItemOfArray(items[0], items), false)
    assert.equal(isLastItemOfArray(undefined, []), false)
    assert.equal(isLastItemOfArray(items[0], undefined), false)
  })

  it('uses the aria label or the text for the dropdown', () => {
    assert.equal(dropdownAriaLabel({ text: 'Lenguaje', ariaLabel: 'Select language' }), 'Select language')
    assert.equal(dropdownAriaLabel({ text: 'Lenguaje' }), 'Lenguaje')
  })
})
