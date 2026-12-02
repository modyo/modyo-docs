import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import {
  ensureEndingSlash,
  ensureExt,
  getHash,
  groupHeaders,
  isActive,
  isExternal,
  isIncludedRoute,
  isMailto,
  isSameRoute,
  isTel,
  normalize,
  resolveHeaders,
  resolveItem,
  resolveMatchingConfig,
  resolveNavLinkItem,
  resolvePage,
  resolvePath,
  resolveSidebarItems,
  routerLinkAttrs,
  routerLinkState,
  type LegacyPage,
} from './theme-util.ts'

const pages: LegacyPage[] = [
  { path: '/es/platform/', regularPath: '/es/platform/' },
  { path: '/es/platform/learn-modyo.html', regularPath: '/es/platform/learn-modyo.html', title: 'Aprende' },
  { path: '/es/platform/core/api.html', regularPath: '/es/platform/core/api.html' },
]

describe('normalize', () => {
  it('decodes and removes hash and extension', () => {
    assert.equal(normalize('/es/a%C3%B1o.html#x'), '/es/año')
    assert.equal(normalize('/es/page.md'), '/es/page')
    assert.equal(normalize('/es/'), '/es/')
  })
})

describe('getHash', () => {
  it('returns an empty string without path', () => {
    assert.equal(getHash(''), '')
    assert.equal(getHash(undefined), '')
  })

  it('returns the hash or undefined', () => {
    assert.equal(getHash('/es/#intro'), '#intro')
    assert.equal(getHash('/es/'), undefined)
  })
})

describe('link kinds', () => {
  it('detects external, mailto and tel links', () => {
    assert.equal(isExternal('https://modyo.com'), true)
    assert.equal(isExternal('/es/'), false)
    assert.equal(isMailto('mailto:a@b.c'), true)
    assert.equal(isMailto('https://x'), false)
    assert.equal(isTel('tel:123'), true)
    assert.equal(isTel('/tel'), false)
  })
})

describe('ensureExt', () => {
  it('keeps external links and paths ending with slash', () => {
    assert.equal(ensureExt('https://modyo.com'), 'https://modyo.com')
    assert.equal(ensureExt('/es/platform/'), '/es/platform/')
  })

  it('adds the html extension and keeps the hash', () => {
    assert.equal(ensureExt('/es/platform/key'), '/es/platform/key.html')
    assert.equal(ensureExt('/es/platform/key.md#a'), '/es/platform/key.html#a')
  })
})

describe('isActive', () => {
  it('compares normalized paths', () => {
    assert.equal(isActive({ path: '/es/x.html', hash: '' }, '/es/x'), true)
    assert.equal(isActive({ path: '/es/x.html', hash: '' }, '/es/y'), false)
  })

  it('requires the same hash when the link has one', () => {
    assert.equal(isActive({ path: '/es/x.html', hash: '#a' }, '/es/x.html#a'), true)
    assert.equal(isActive({ path: '/es/x.html', hash: '#b' }, '/es/x.html#a'), false)
  })

  it('handles missing paths', () => {
    assert.equal(isActive({ path: '', hash: '' }, undefined), true)
    assert.equal(isActive({ path: '/es/', hash: '' }, null), false)
  })
})

describe('resolvePath', () => {
  it('returns absolute paths', () => {
    assert.equal(resolvePath('/es/a', '/es/'), '/es/a')
  })

  it('appends query and hash to the base', () => {
    assert.equal(resolvePath('#x', '/es/a.html'), '/es/a.html#x')
    assert.equal(resolvePath('?q', '/es/a.html'), '/es/a.html?q')
  })

  it('resolves relative segments', () => {
    assert.equal(resolvePath('b', '/es/a/'), '/es/a/b')
    assert.equal(resolvePath('../b', '/es/a/c'), '/es/b')
    assert.equal(resolvePath('./b', '/es/a/c'), '/es/a/b')
    assert.equal(resolvePath('b', '/es/a', true), '/es/a/b')
    assert.equal(resolvePath('b', 'es', true), '/es/b')
  })
})

describe('resolvePage', () => {
  it('returns external items', () => {
    assert.deepEqual(resolvePage(pages, 'https://modyo.com'), { type: 'external', path: 'https://modyo.com' })
  })

  it('finds a page by path and base', () => {
    assert.deepEqual(resolvePage(pages, 'learn-modyo', '/es/platform/'), {
      path: '/es/platform/learn-modyo.html',
      regularPath: '/es/platform/learn-modyo.html',
      title: 'Aprende',
      type: 'page',
    })
    assert.deepEqual(resolvePage(pages, '/es/platform/'), { path: '/es/platform/', regularPath: '/es/platform/', type: 'page' })
  })

  it('logs and returns an empty item for missing pages', (t) => {
    const error = t.mock.method(console, 'error', () => {})
    assert.deepEqual(resolvePage(pages, '/es/missing'), {})
    assert.equal(error.mock.calls[0].arguments[0], '[vuepress] No matching page found for sidebar item "/es/missing"')
  })
})

describe('groupHeaders', () => {
  it('groups h3 headers under the previous h2 without mutating input', () => {
    const headers = [
      { level: 3, title: 'Orphan', slug: 'orphan' },
      { level: 2, title: 'A', slug: 'a' },
      { level: 3, title: 'A1', slug: 'a1' },
      { level: 3, title: 'A2', slug: 'a2' },
      { level: 2, title: 'B', slug: 'b' },
    ]
    assert.deepEqual(groupHeaders(headers), [
      {
        level: 2,
        title: 'A',
        slug: 'a',
        children: [{ level: 3, title: 'A1', slug: 'a1' }, { level: 3, title: 'A2', slug: 'a2' }],
      },
      { level: 2, title: 'B', slug: 'b' },
    ])
    assert.equal('children' in headers[1], false)
  })
})

describe('resolveHeaders', () => {
  it('builds an auto group from the page headers', () => {
    const page = {
      title: 'Page',
      path: '/es/x.html',
      frontmatter: {},
      headers: [{ level: 2, title: 'A', slug: 'a' }, { level: 3, title: 'A1', slug: 'a1' }, { level: 2, title: 'B', slug: 'b' }],
    }
    assert.deepEqual(resolveHeaders(page), [{
      type: 'group',
      collapsable: false,
      title: 'Page',
      path: null,
      children: [
        { type: 'auto', title: 'A', basePath: '/es/x.html', path: '/es/x.html#a', children: [{ level: 3, title: 'A1', slug: 'a1' }] },
        { type: 'auto', title: 'B', basePath: '/es/x.html', path: '/es/x.html#b', children: [] },
      ],
    }])
  })

  it('works without headers', () => {
    assert.deepEqual(resolveHeaders({ title: 'P', path: '/p.html', frontmatter: {} })[0].children, [])
  })
})

describe('resolveNavLinkItem', () => {
  it('marks items with children as links without mutating', () => {
    const item = { text: 'Lang', items: [{ text: 'A', link: '/a/' }] }
    assert.equal(resolveNavLinkItem(item).type, 'links')
    assert.equal('type' in item, false)
  })

  it('marks plain and empty items as link', () => {
    assert.equal(resolveNavLinkItem({ text: 'A', link: '/a/' }).type, 'link')
    assert.equal(resolveNavLinkItem({ text: 'A', items: [] }).type, 'link')
  })
})

describe('resolveMatchingConfig', () => {
  it('uses the root base for arrays', () => {
    assert.deepEqual(resolveMatchingConfig('/es/x.html', ['a']), { base: '/', config: ['a'] })
  })

  it('matches the first base that prefixes the path', () => {
    const config = { '/es/platform/': ['p'], '/es/': ['e'] }
    assert.deepEqual(resolveMatchingConfig('/es/platform/x.html', config), { base: '/es/platform/', config: ['p'] })
    assert.deepEqual(resolveMatchingConfig('/es/platform', config), { base: '/es/platform/', config: ['p'] })
    assert.deepEqual(resolveMatchingConfig('/en/x.html', config), {})
  })
})

describe('ensureEndingSlash', () => {
  it('adds a slash unless the path ends with slash or html', () => {
    assert.equal(ensureEndingSlash('/es'), '/es/')
    assert.equal(ensureEndingSlash('/es/'), '/es/')
    assert.equal(ensureEndingSlash('/es/a.html'), '/es/a.html')
  })
})

describe('resolveItem', () => {
  it('resolves strings and tuples', () => {
    assert.equal(resolveItem('/es/platform/core/api', pages, '/').path, '/es/platform/core/api.html')
    assert.deepEqual(resolveItem(['/es/platform/', 'Inicio'], pages, '/'), {
      path: '/es/platform/',
      regularPath: '/es/platform/',
      type: 'page',
      title: 'Inicio',
    })
  })

  it('resolves a group without children as a page', () => {
    assert.deepEqual(resolveItem({ title: 'API', path: '/es/platform/core/api' }, pages, '/'), {
      path: '/es/platform/core/api.html',
      regularPath: '/es/platform/core/api.html',
      type: 'page',
      title: 'API',
    })
  })

  it('resolves nested groups', () => {
    assert.deepEqual(resolveItem({ title: 'G', path: '/es/platform/', collapsable: true, children: [['/es/platform/', 'Inicio']] }, pages, '/'), {
      type: 'group',
      path: '/es/platform/',
      title: 'G',
      sidebarDepth: undefined,
      children: [{ path: '/es/platform/', regularPath: '/es/platform/', type: 'page', title: 'Inicio' }],
      collapsable: true,
    })
    assert.deepEqual(resolveItem({ title: 'F', collapsable: false }, pages, '/'), {
      type: 'group',
      path: undefined,
      title: 'F',
      sidebarDepth: undefined,
      children: [],
      collapsable: false,
    })
  })

  it('logs too deep groups', (t) => {
    const error = t.mock.method(console, 'error', () => {})
    resolveItem({ title: 'Deep' }, pages, '/', 4)
    assert.equal(error.mock.calls[0].arguments[0], '[vuepress] detected a too deep nested sidebar group.')
  })
})

describe('resolveSidebarItems', () => {
  const themeConfig = {
    locales: {
      '/es/': { sidebar: { '/es/platform/': [['/es/platform/', 'Inicio'] as [string, string]] } },
    },
  }
  const page = { title: 'P', path: '/es/platform/', frontmatter: {} as Record<string, unknown> }

  it('resolves the locale sidebar for the path', () => {
    assert.deepEqual(resolveSidebarItems(page, '/es/platform/', { pages, themeConfig }, '/es/'), [
      { path: '/es/platform/', regularPath: '/es/platform/', type: 'page', title: 'Inicio' },
    ])
  })

  it('returns an empty list when no config matches', () => {
    assert.deepEqual(resolveSidebarItems(page, '/es/other/', { pages, themeConfig }, '/es/'), [])
  })

  it('falls back to the root sidebar', () => {
    assert.deepEqual(resolveSidebarItems(page, '/x.html', { pages, themeConfig: { sidebar: ['/es/platform/'] } }, ''), [
      { path: '/es/platform/', regularPath: '/es/platform/', type: 'page' },
    ])
    assert.deepEqual(resolveSidebarItems(page, '/x.html', { pages, themeConfig: { locales: {}, sidebar: ['/es/platform/'] } }, '/fr/'), [
      { path: '/es/platform/', regularPath: '/es/platform/', type: 'page' },
    ])
  })

  it('returns an empty list without sidebar', () => {
    assert.deepEqual(resolveSidebarItems(page, '/x.html', { pages, themeConfig: {} }, '/es/'), [])
  })

  it('resolves auto sidebars from the page headers', () => {
    const autoPage = { ...page, frontmatter: { sidebar: 'auto' }, headers: [{ level: 2, title: 'A', slug: 'a' }] }
    assert.equal(resolveSidebarItems(autoPage, '/es/platform/', { pages, themeConfig }, '/es/')[0].children?.[0].path, '/es/platform/#a')
  })
})

describe('router link emulation', () => {
  const route = { path: '/es/platform/learn-modyo.html', hash: '' }

  it('compares same routes ignoring the trailing slash', () => {
    assert.equal(isSameRoute({ path: '/es/platform/', hash: '' }, '/es/platform'), true)
    assert.equal(isSameRoute({ path: '/es/platform/', hash: '#a' }, '/es/platform/#a'), true)
    assert.equal(isSameRoute({ path: '/es/platform/', hash: '#a' }, '/es/platform/'), false)
  })

  it('detects included routes', () => {
    assert.equal(isIncludedRoute(route, '/es/platform/'), true)
    assert.equal(isIncludedRoute(route, '/es/platform/core/'), false)
    assert.equal(isIncludedRoute({ path: '/es/', hash: '#a' }, '/es/#a'), true)
    assert.equal(isIncludedRoute({ path: '/es/', hash: '#a' }, '/es/#b'), false)
  })

  it('returns the router-link classes and aria-current', () => {
    assert.deepEqual(routerLinkState(route, '/es/platform/'), { classes: ['router-link-active'], ariaCurrent: undefined })
    assert.deepEqual(routerLinkState(route, '/es/platform/learn-modyo.html'), {
      classes: ['router-link-exact-active', 'router-link-active'],
      ariaCurrent: 'page',
    })
    assert.deepEqual(routerLinkState(route, '/es/platform/', { exact: true }), { classes: [], ariaCurrent: undefined })
    assert.deepEqual(routerLinkState(route, '/es/platform/learn-modyo.html', { activeClass: '', exactActiveClass: '' }), {
      classes: [],
      ariaCurrent: 'page',
    })
    assert.deepEqual(routerLinkState(route, '/es/other.html', { activeClass: '', exactActiveClass: '' }), {
      classes: [],
      ariaCurrent: undefined,
    })
  })

  it('reproduces the aria-current of included routes when both classes are empty', () => {
    assert.deepEqual(routerLinkState(route, '/es/platform/', { activeClass: '', exactActiveClass: '' }), {
      classes: [],
      ariaCurrent: 'page',
    })
  })

  it('builds link attributes without empty values', () => {
    assert.deepEqual(routerLinkAttrs({ classes: [], ariaCurrent: undefined }), {})
    assert.deepEqual(routerLinkAttrs({ classes: ['router-link-active'], ariaCurrent: 'page' }), {
      class: ['router-link-active'],
      'aria-current': 'page',
    })
  })
})
