import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import {
  LINK_TYPES,
  arrowClass,
  descendantIsActive,
  hasActiveChild,
  resolveMaxDepth,
  resolveNext,
  resolveOpenGroupIndex,
  resolvePageLink,
  resolvePrev,
  resolveSidebarLink,
  resolveSubHeaders,
  sidebarGroupClasses,
  toggleGroupIndex,
  type PageLinkContext,
} from './theme-sidebar.ts'
import type { SidebarItem } from './theme-util.ts'

const route = (path: string, hash = '') => ({ path, hash })

const items: SidebarItem[] = [
  {
    type: 'group',
    title: 'Primeros Pasos',
    path: '/es/platform/',
    collapsable: true,
    children: [
      { type: 'page', path: '/es/platform/', title: 'Bienvenido' },
      { type: 'page', path: '/es/platform/learn-modyo.html', title: 'Aprende' },
    ],
  },
  {
    type: 'group',
    title: 'Plataforma',
    path: '/es/platform/core/',
    collapsable: true,
    children: [
      { type: 'page', path: '/es/platform/core/', title: 'Introducción' },
      {
        type: 'group',
        title: 'Integraciones',
        path: '/es/platform/core/integrations/',
        collapsable: true,
        children: [{ type: 'page', path: '/es/platform/core/integrations/scim.html', title: 'SCIM' }],
      },
      { type: 'external', path: 'https://modyo.com' },
    ],
  },
  { type: 'page', path: '/es/platform/tools.html', title: 'Utilidades' },
]

describe('descendantIsActive', () => {
  it('detects the group path and nested children', () => {
    assert.equal(descendantIsActive(route('/es/platform/core/'), items[1]), true)
    assert.equal(descendantIsActive(route('/es/platform/core/integrations/scim.html'), items[1]), true)
    assert.equal(descendantIsActive(route('/es/platform/learn-modyo.html'), items[0]), true)
    assert.equal(descendantIsActive(route('/es/platform/tools.html'), items[1]), false)
  })

  it('ignores non group items and groups without children', () => {
    assert.equal(descendantIsActive(route('/es/platform/tools.html'), items[2]), false)
    assert.equal(descendantIsActive(route('/x.html'), { type: 'group', title: 'Empty' }), false)
  })
})

describe('resolveOpenGroupIndex', () => {
  it('returns the index of the active group or -1', () => {
    assert.equal(resolveOpenGroupIndex(route('/es/platform/core/integrations/scim.html'), items), 1)
    assert.equal(resolveOpenGroupIndex(route('/es/platform/tools.html'), items), -1)
  })
})

describe('toggleGroupIndex', () => {
  it('keeps the active group open', () => {
    assert.equal(toggleGroupIndex(route('/es/platform/'), items, 0, 0), 0)
  })

  it('toggles inactive groups', () => {
    assert.equal(toggleGroupIndex(route('/es/platform/'), items, 1, 0), 1)
    assert.equal(toggleGroupIndex(route('/es/platform/'), items, 1, 1), -1)
    assert.equal(toggleGroupIndex(route('/es/platform/'), items, 5, 5), -1)
  })
})

describe('hasActiveChild', () => {
  const group: SidebarItem = {
    type: 'group',
    title: 'G',
    children: [{ type: 'page', path: '/es/a.html' }, { type: 'group', title: 'No path' }],
  }

  it('only applies to sub groups with children', () => {
    assert.equal(hasActiveChild(route('/es/a.html'), group, 0), false)
    assert.equal(hasActiveChild(route('/es/a.html'), { type: 'group', title: 'G' }, 1), false)
  })

  it('checks the children with a path', () => {
    assert.equal(hasActiveChild(route('/es/a.html'), group, 1), true)
    assert.equal(hasActiveChild(route('/es/c.html'), group, 1), false)
  })
})

describe('group presentation', () => {
  it('builds the group classes', () => {
    assert.deepEqual(sidebarGroupClasses(true, 0), [{ collapsable: true, 'is-sub-group': false }, 'depth-0'])
    assert.deepEqual(sidebarGroupClasses(false, 1), [{ collapsable: false, 'is-sub-group': true }, 'depth-1'])
  })

  it('returns the arrow direction', () => {
    assert.equal(arrowClass(true), 'down')
    assert.equal(arrowClass(false), 'right')
  })

  it('resolves the first defined depth', () => {
    assert.equal(resolveMaxDepth([undefined, 2, 3]), 2)
    assert.equal(resolveMaxDepth([0, 2]), 0)
    assert.equal(resolveMaxDepth([undefined, undefined]), 1)
  })
})

describe('resolveSubHeaders', () => {
  const headers = [{ level: 2, title: 'A', slug: 'a', children: [{ level: 3, title: 'A1', slug: 'a1' }] }]

  it('returns null without children or beyond the max depth', () => {
    assert.equal(resolveSubHeaders(undefined, '/p.html', route('/p.html'), 1), null)
    assert.equal(resolveSubHeaders(headers, '/p.html', route('/p.html'), 0), null)
  })

  it('builds nested sub headers up to the max depth', () => {
    assert.deepEqual(resolveSubHeaders(headers, '/p.html', route('/p.html', '#a'), 1), [
      { to: '/p.html#a', text: 'A', active: true, ariaCurrent: 'page', children: null },
    ])
    assert.deepEqual(resolveSubHeaders(headers, '/p.html', route('/p.html'), 2), [
      {
        to: '/p.html#a',
        text: 'A',
        active: false,
        ariaCurrent: undefined,
        children: [{ to: '/p.html#a1', text: 'A1', active: false, ariaCurrent: undefined, children: null }],
      },
    ])
  })
})

describe('resolveSidebarLink', () => {
  const headers = [{ level: 2, title: 'A', slug: 'a' }, { level: 3, title: 'A1', slug: 'a1' }]

  it('renders the h2 headers of the active page', () => {
    assert.deepEqual(resolveSidebarLink({ type: 'page', path: '/es/p.html', title: 'P', headers }, route('/es/p.html'), 1, false), {
      external: false,
      link: { to: '/es/p.html', text: 'P', active: true, ariaCurrent: 'page' },
      children: [{ to: '/es/p.html#a', text: 'A', active: false, ariaCurrent: undefined, children: null }],
    })
  })

  it('renders an empty list when the page only has h3 headers', () => {
    const view = resolveSidebarLink({ type: 'page', path: '/es/p.html', title: 'P', headers: [headers[1]] }, route('/es/p.html'), 1, false)
    assert.deepEqual(view.children, [])
  })

  it('skips headers for inactive pages unless all headers are displayed', () => {
    const item: SidebarItem = { type: 'page', path: '/es/p.html', headers }
    assert.deepEqual(resolveSidebarLink(item, route('/es/q.html'), 1, false), {
      external: false,
      link: { to: '/es/p.html', text: '/es/p.html', active: false, ariaCurrent: undefined },
      children: null,
    })
    assert.equal(resolveSidebarLink(item, route('/es/q.html'), 1, true).children?.length, 1)
  })

  it('skips headers for hash links and pages without headers', () => {
    assert.equal(resolveSidebarLink({ type: 'page', path: '/es/p.html#a', headers }, route('/es/p.html', '#a'), 1, false).children, null)
    assert.equal(resolveSidebarLink({ type: 'page', path: '/es/p.html' }, route('/es/p.html'), 1, false).children, null)
  })

  it('marks external items', () => {
    assert.deepEqual(resolveSidebarLink({ type: 'external', path: 'https://modyo.com' }, route('/es/'), 1, false), {
      external: true,
      link: { to: 'https://modyo.com', text: 'https://modyo.com', active: false, ariaCurrent: undefined },
      children: null,
    })
  })

  it('renders auto items with their children', () => {
    const auto: SidebarItem = {
      type: 'auto',
      title: 'A',
      basePath: '/es/p.html',
      path: '/es/p.html#a',
      children: [{ level: 3, title: 'A1', slug: 'a1' }],
    }
    const view = resolveSidebarLink(auto, route('/es/p.html', '#a1'), 2, false)
    assert.equal(view.link.active, true)
    assert.deepEqual(view.children, [{ to: '/es/p.html#a1', text: 'A1', active: true, ariaCurrent: 'page', children: null }])
    assert.equal(resolveSidebarLink({ type: 'auto', path: '/es/p.html#a' }, route('/es/p.html', '#a'), 1, false).link.active, true)
    assert.equal(resolveSidebarLink({ type: 'auto', path: '/es/p.html#a' }, route('/es/p.html', '#b'), 1, false).link.active, false)
  })

  it('handles items without path', () => {
    assert.equal(resolveSidebarLink({}, route('/es/'), 1, false).link.to, '')
  })
})

describe('page navigation', () => {
  const sidebar = items
  const context = (overrides: Partial<PageLinkContext> = {}): PageLinkContext => ({
    themeConfig: {},
    frontmatter: {},
    page: { path: '/es/platform/learn-modyo.html' },
    routePath: '/es/platform/learn-modyo.html',
    pages: [{ path: '/es/platform/tools.html', regularPath: '/es/platform/tools.html', title: 'Utilidades' }],
    sidebarItems: sidebar,
    ...overrides,
  })

  it('finds previous and next items in the flattened sidebar', () => {
    assert.equal(resolvePrev({ path: '/es/platform/learn-modyo.html' }, sidebar)?.path, '/es/platform/')
    assert.equal(resolveNext({ path: '/es/platform/learn-modyo.html' }, sidebar)?.path, '/es/platform/core/')
    assert.equal(resolveNext({ path: '/es/platform/tools.html' }, sidebar), undefined)
    assert.equal(resolvePrev({ path: '/es/missing.html' }, sidebar), undefined)
  })

  it('skips groups without children', () => {
    const withEmptyGroup: SidebarItem[] = [
      { type: 'page', path: '/a.html' },
      { type: 'group', title: 'G' },
      { type: 'page', path: '/b.html' },
    ]
    assert.equal(resolveNext({ path: '/a.html' }, withEmptyGroup)?.path, '/b.html')
    assert.equal(resolvePrev({ path: '/b.html' }, withEmptyGroup)?.path, '/a.html')
  })

  it('resolves links from the sidebar by default', () => {
    assert.equal(resolvePageLink(LINK_TYPES.PREV, context())?.title, 'Bienvenido')
    assert.equal(resolvePageLink(LINK_TYPES.NEXT, context())?.title, 'Introducción')
  })

  it('disables links from frontmatter or theme config', () => {
    assert.equal(resolvePageLink(LINK_TYPES.NEXT, context({ frontmatter: { next: false } })), undefined)
    assert.equal(resolvePageLink(LINK_TYPES.PREV, context({ themeConfig: { prevLinks: false } })), undefined)
    assert.equal(resolvePageLink(LINK_TYPES.NEXT, context({ themeConfig: { nextLinks: false }, frontmatter: { next: null } })), undefined)
  })

  it('resolves explicit string links', () => {
    assert.deepEqual(resolvePageLink(LINK_TYPES.NEXT, context({ frontmatter: { next: './tools' } })), {
      path: '/es/platform/tools.html',
      regularPath: '/es/platform/tools.html',
      title: 'Utilidades',
      type: 'page',
    })
    assert.equal(resolvePageLink(LINK_TYPES.PREV, context({ frontmatter: { prev: 'https://modyo.com' } }))?.type, 'external')
  })
})
