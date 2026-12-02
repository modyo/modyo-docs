import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import type { LegacyThemeConfig } from './legacy-navigation.ts'
import {
  GTM_NOSCRIPT,
  LEGACY_STATE,
  MOBILE_DESKTOP_BREAKPOINT,
  NOT_FOUND_MESSAGES,
  appendGtmNoscript,
  decodeHash,
  isAlgoliaSearch,
  linksWrapMaxWidth,
  linksWrapAttrs,
  nextSidebarState,
  pageClasses,
  pagePath,
  pickNotFoundMessage,
  resolveLegacySidebarItems,
  resolveLegacyState,
  resolveLocalePath,
  resolveSwipe,
  routeKey,
  setTransitionHeight,
  shouldShowNavbar,
  shouldShowSearch,
  shouldShowSidebar,
  unsetTransitionHeight,
  withRouteHash,
} from './theme-layout.ts'

const legacy: LegacyThemeConfig = {
  locales: {
    '/en/': { lang: 'en', label: 'English', selectText: 'Languages', nav: [], sidebar: {} },
    '/es/': {
      lang: 'es',
      label: 'Español',
      selectText: 'Lenguaje',
      nav: [{ text: 'Plataforma', link: '/es/platform/' }],
      sidebar: { '/es/platform/': [['/es/platform/', 'Inicio'], ['/es/platform/learn-modyo', 'Aprende']] },
    },
  },
  routes: ['/en/platform/', '/es/platform/', '/es/platform/learn-modyo.html'],
}

const headers = [{ level: 2, title: 'A', slug: 'a' }]

describe('pagePath', () => {
  it('converts relative paths to VuePress page paths', () => {
    assert.equal(pagePath('es/platform/index.md'), '/es/platform/')
    assert.equal(pagePath('es/platform/README.md'), '/es/platform/')
    assert.equal(pagePath('index.md'), '/')
    assert.equal(pagePath('es/platform/learn-modyo.md'), '/es/platform/learn-modyo.html')
  })
})

describe('decodeHash', () => {
  it('decodes the hash and keeps malformed values', () => {
    assert.equal(decodeHash('#introducci%C3%B3n'), '#introducción')
    assert.equal(decodeHash('#%E0%A4%A'), '#%E0%A4%A')
  })
})

describe('resolveLocalePath', () => {
  it('returns the longest matching locale or the root', () => {
    assert.equal(resolveLocalePath('/es/platform/', ['/', '/es/', '/es/platform/']), '/es/platform/')
    assert.equal(resolveLocalePath('/es/x.html', ['/en/', '/es/']), '/es/')
    assert.equal(resolveLocalePath('/fr/', ['/en/', '/es/']), '/')
  })
})

describe('resolveLegacyState', () => {
  it('resolves route, locale and pages with the current headers', () => {
    const state = resolveLegacyState({ relativePath: 'es/platform/index.md', title: 'Bienvenido', frontmatter: { a: 1 }, headers }, legacy)
    assert.deepEqual(state.route, { path: '/es/platform/', hash: '' })
    assert.deepEqual(state.page, { path: '/es/platform/', regularPath: '/es/platform/', title: 'Bienvenido', frontmatter: { a: 1 }, headers })
    assert.equal(state.localePath, '/es/')
    assert.equal(state.lang, 'es')
    assert.equal(state.themeLocale, legacy.locales['/es/'])
    assert.equal(state.locales, legacy.locales)
    assert.equal(state.routes, legacy.routes)
    assert.deepEqual(state.pages, [
      { path: '/en/platform/', regularPath: '/en/platform/' },
      { path: '/es/platform/', regularPath: '/es/platform/', headers },
      { path: '/es/platform/learn-modyo.html', regularPath: '/es/platform/learn-modyo.html' },
    ])
  })

  it('drops empty headers and works without legacy config', () => {
    const state = resolveLegacyState({ relativePath: '404.md', title: '404', frontmatter: {}, headers: [] }, undefined)
    assert.equal(state.page.headers, undefined)
    assert.equal(state.localePath, '/')
    assert.equal(state.lang, '')
    assert.deepEqual(state.themeLocale, {})
    assert.deepEqual(state.pages, [])
  })
})

describe('withRouteHash', () => {
  it('replaces only the route hash and keeps the page state', () => {
    const base = resolveLegacyState({ relativePath: 'es/platform/index.md', title: 'Bienvenido', frontmatter: {}, headers }, legacy)
    const state = withRouteHash(base, '#b')
    assert.deepEqual(state.route, { path: '/es/platform/', hash: '#b' })
    assert.deepEqual(base.route, { path: '/es/platform/', hash: '' })
    assert.equal(state.page, base.page)
    assert.equal(state.pages, base.pages)
    assert.equal(state.locales, base.locales)
  })
})

describe('resolveLegacySidebarItems', () => {
  it('resolves the sidebar of the current locale', () => {
    const state = resolveLegacyState({ relativePath: 'es/platform/learn-modyo.md', title: 'Aprende', frontmatter: {}, headers }, legacy)
    assert.deepEqual(resolveLegacySidebarItems(state), [
      { path: '/es/platform/', regularPath: '/es/platform/', type: 'page', title: 'Inicio' },
      { path: '/es/platform/learn-modyo.html', regularPath: '/es/platform/learn-modyo.html', headers, type: 'page', title: 'Aprende' },
    ])
  })
})

describe('shouldShowNavbar', () => {
  it('hides the navbar when disabled', () => {
    assert.equal(shouldShowNavbar({ navbar: false }, {}, 'Modyo Docs', []), false)
    assert.equal(shouldShowNavbar({}, { navbar: false }, 'Modyo Docs', []), false)
  })

  it('shows the navbar when any source exists', () => {
    assert.equal(shouldShowNavbar({}, {}, 'Modyo Docs', undefined), true)
    assert.equal(shouldShowNavbar({}, { logo: '/l.png' }, undefined), true)
    assert.equal(shouldShowNavbar({}, { repo: 'a/b' }, undefined), true)
    assert.equal(shouldShowNavbar({}, { nav: [] }, undefined), true)
    assert.equal(shouldShowNavbar({}, {}, '', []), true)
    assert.equal(shouldShowNavbar({}, {}, undefined), false)
  })
})

describe('shouldShowSidebar', () => {
  it('requires a non home page with sidebar items', () => {
    assert.equal(shouldShowSidebar({}, [{ type: 'page' }]), true)
    assert.equal(shouldShowSidebar({ home: true }, [{ type: 'page' }]), false)
    assert.equal(shouldShowSidebar({ sidebar: false }, [{ type: 'page' }]), false)
    assert.equal(shouldShowSidebar({}, []), false)
  })
})

describe('pageClasses', () => {
  it('builds the theme container classes', () => {
    assert.deepEqual(pageClasses(true, false, true, 'custom'), [
      { 'no-navbar': false, 'sidebar-open': false, 'no-sidebar': false },
      'custom',
    ])
    assert.deepEqual(pageClasses(false, true, false, undefined), [
      { 'no-navbar': true, 'sidebar-open': true, 'no-sidebar': true },
      undefined,
    ])
  })
})

describe('nextSidebarState', () => {
  it('uses the boolean argument or toggles', () => {
    assert.equal(nextSidebarState(false, true), true)
    assert.equal(nextSidebarState(true, false), false)
    assert.equal(nextSidebarState(true), false)
    assert.equal(nextSidebarState(false, 'x'), true)
  })
})

describe('resolveSwipe', () => {
  it('opens on a right swipe from the left edge', () => {
    assert.equal(resolveSwipe({ x: 10, y: 100 }, { x: 100, y: 110 }), true)
  })

  it('closes on other horizontal swipes', () => {
    assert.equal(resolveSwipe({ x: 120, y: 100 }, { x: 200, y: 100 }), false)
    assert.equal(resolveSwipe({ x: 200, y: 100 }, { x: 100, y: 100 }), false)
  })

  it('ignores short or vertical swipes', () => {
    assert.equal(resolveSwipe({ x: 10, y: 100 }, { x: 40, y: 100 }), undefined)
    assert.equal(resolveSwipe({ x: 10, y: 100 }, { x: 70, y: 200 }), undefined)
  })
})

describe('linksWrapMaxWidth', () => {
  it('returns null on mobile widths', () => {
    assert.equal(linksWrapMaxWidth(MOBILE_DESKTOP_BREAKPOINT - 1, 700, '24px', '24px', 100), null)
  })

  it('subtracts paddings and the site name width', () => {
    assert.equal(linksWrapMaxWidth(1280, 1280, '24px', '24px', 112), 1120)
    assert.equal(linksWrapMaxWidth(1280, 1280, '24px', '24px', undefined), 1232)
  })

  it('builds the inline style attribute only with a width', () => {
    assert.deepEqual(linksWrapAttrs(1120), { style: { 'max-width': '1120px' } })
    assert.deepEqual(linksWrapAttrs(null), {})
  })
})

describe('search', () => {
  it('detects algolia from the search provider', () => {
    assert.equal(isAlgoliaSearch({ search: { provider: 'algolia', options: { apiKey: 'k', indexName: 'i' } } }), true)
    assert.equal(isAlgoliaSearch({ search: { provider: 'algolia', options: { apiKey: 'k' } } }), false)
    assert.equal(isAlgoliaSearch({ search: { provider: 'local' } }), false)
    assert.equal(isAlgoliaSearch({ search: { provider: 'algolia' } }), false)
    assert.equal(isAlgoliaSearch({}), false)
  })

  it('hides the search on the locale home', () => {
    const theme = { search: { provider: 'algolia', options: { apiKey: 'k', indexName: 'i' } } }
    const home = resolveLegacyState({ relativePath: 'es/index.md', title: '', frontmatter: {} }, legacy)
    const inner = resolveLegacyState({ relativePath: 'es/platform/index.md', title: '', frontmatter: {} }, legacy)
    assert.equal(shouldShowSearch(theme, home), false)
    assert.equal(shouldShowSearch(theme, inner), true)
    assert.equal(shouldShowSearch({}, inner), false)
  })
})

describe('pickNotFoundMessage', () => {
  it('picks one of the four messages', () => {
    assert.equal(NOT_FOUND_MESSAGES.length, 4)
    assert.equal(pickNotFoundMessage(0), `There's nothing here.`)
    assert.equal(pickNotFoundMessage(0.99), `Looks like we've got some broken links.`)
  })
})

describe('appendGtmNoscript', () => {
  it('appends the GTM noscript iframe to the body', () => {
    const appended: { tag: string, innerHTML: string }[] = []
    const doc = {
      createElement: (tag: string) => ({ tag, innerHTML: '' }),
      body: { appendChild: (node: { tag: string, innerHTML: string }) => appended.push(node) },
    }
    appendGtmNoscript(doc as unknown as Document)
    assert.deepEqual(appended, [{ tag: 'noscript', innerHTML: GTM_NOSCRIPT }])
  })
})

describe('helpers', () => {
  it('exposes a symbol injection key', () => {
    assert.equal(typeof LEGACY_STATE, 'symbol')
  })

  it('builds a route key with the hash', () => {
    assert.equal(routeKey({ path: '/es/', hash: '#a' }), '/es/#a')
  })

  it('sets and unsets the transition height', () => {
    const element = { scrollHeight: 120, style: { height: '' } }
    setTransitionHeight(element)
    assert.equal(element.style.height, '120px')
    unsetTransitionHeight(element)
    assert.equal(element.style.height, '')
  })
})
