import type { LegacyNavItem, LegacySidebarItem } from './legacy-navigation.ts'

export const hashRE = /#.*$/
export const extRE = /\.(md|html)$/
export const endingSlashRE = /\/$/
export const outboundRE = /^[a-z]+:/i

export interface LegacyRoute {
  path: string
  hash: string
}

export interface LegacyHeader {
  level: number
  title: string
  slug: string
  children?: LegacyHeader[]
}

export interface LegacyPage {
  path: string
  regularPath: string
  title?: string
  headers?: LegacyHeader[]
}

export interface SidebarItem {
  type?: 'page' | 'external' | 'auto' | 'group'
  path?: string | null
  regularPath?: string
  title?: string
  basePath?: string
  slug?: string
  level?: number
  sidebarDepth?: number
  collapsable?: boolean
  headers?: LegacyHeader[]
  children?: SidebarItem[]
}

export interface SidebarPageContext {
  title?: string
  path: string
  frontmatter: Record<string, unknown>
  headers?: LegacyHeader[]
}

export interface SidebarThemeConfig {
  sidebar?: unknown
  locales?: Record<string, { sidebar?: unknown }>
}

export interface SidebarSite {
  pages: LegacyPage[]
  themeConfig: SidebarThemeConfig
}

export interface ResolvedNavLinkItem extends LegacyNavItem {
  type: 'link' | 'links'
}

export interface RouterLinkState {
  classes: string[]
  ariaCurrent: 'page' | undefined
}

export function normalize(path: string): string {
  return decodeURI(path)
    .replace(hashRE, '')
    .replace(extRE, '')
}

export function getHash(path: string | null | undefined): string | undefined {
  if (!path) return ''
  const match = path.match(hashRE)
  if (match) {
    return match[0]
  }
  return undefined
}

export function isExternal(path: string): boolean {
  return outboundRE.test(path)
}

export function isMailto(path: string): boolean {
  return /^mailto:/.test(path)
}

export function isTel(path: string): boolean {
  return /^tel:/.test(path)
}

export function ensureExt(path: string): string {
  if (isExternal(path)) {
    return path
  }
  const hashMatch = path.match(hashRE)
  const hash = hashMatch ? hashMatch[0] : ''
  const normalized = normalize(path)

  if (endingSlashRE.test(normalized)) {
    return path
  }
  return normalized + '.html' + hash
}

export function isActive(route: LegacyRoute, path: string | null | undefined): boolean {
  const routeHash = route.hash
  const linkHash = getHash(path)
  if (linkHash && routeHash !== linkHash) {
    return false
  }
  const routePath = normalize(route.path)
  const pagePath = normalize(path ?? '')
  return routePath === pagePath
}

export function resolvePage(pages: LegacyPage[], rawPath: string, base?: string): SidebarItem {
  if (isExternal(rawPath)) {
    return {
      type: 'external',
      path: rawPath,
    }
  }
  if (base) {
    rawPath = resolvePath(rawPath, base)
  }
  const path = normalize(rawPath)
  for (let i = 0; i < pages.length; i++) {
    if (normalize(pages[i].regularPath) === path) {
      return Object.assign({}, pages[i], {
        type: 'page' as const,
        path: ensureExt(pages[i].path),
      })
    }
  }
  console.error(`[vuepress] No matching page found for sidebar item "${rawPath}"`)
  return {}
}

export function resolvePath(relative: string, base: string, append?: boolean): string {
  const firstChar = relative.charAt(0)
  if (firstChar === '/') {
    return relative
  }

  if (firstChar === '?' || firstChar === '#') {
    return base + relative
  }

  const stack = base.split('/')

  if (!append || !stack[stack.length - 1]) {
    stack.pop()
  }

  const segments = relative.replace(/^\//, '').split('/')
  for (let i = 0; i < segments.length; i++) {
    const segment = segments[i]
    if (segment === '..') {
      stack.pop()
    } else if (segment !== '.') {
      stack.push(segment)
    }
  }

  if (stack[0] !== '') {
    stack.unshift('')
  }

  return stack.join('/')
}

export function resolveSidebarItems(
  page: SidebarPageContext,
  regularPath: string,
  site: SidebarSite,
  localePath: string,
): SidebarItem[] {
  const { pages, themeConfig } = site

  const localeConfig = localePath && themeConfig.locales
    ? themeConfig.locales[localePath] || themeConfig
    : themeConfig

  const pageSidebarConfig = page.frontmatter.sidebar || localeConfig.sidebar || themeConfig.sidebar
  if (pageSidebarConfig === 'auto') {
    return resolveHeaders(page)
  }

  const sidebarConfig = localeConfig.sidebar || themeConfig.sidebar
  if (!sidebarConfig) {
    return []
  }
  const { base, config } = resolveMatchingConfig(regularPath, sidebarConfig as LegacySidebarItem[] | Record<string, LegacySidebarItem[]>)
  return config
    ? config.map((item) => resolveItem(item, pages, base as string))
    : []
}

export function resolveHeaders(page: SidebarPageContext): SidebarItem[] {
  const headers = groupHeaders(page.headers || [])
  return [{
    type: 'group',
    collapsable: false,
    title: page.title,
    path: null,
    children: headers.map((h) => ({
      type: 'auto' as const,
      title: h.title,
      basePath: page.path,
      path: page.path + '#' + h.slug,
      children: h.children || [],
    })),
  }]
}

export function groupHeaders(headers: LegacyHeader[]): LegacyHeader[] {
  const copies = headers.map((h) => Object.assign({}, h))
  let lastH2: LegacyHeader | undefined
  copies.forEach((h) => {
    if (h.level === 2) {
      lastH2 = h
    } else if (lastH2) {
      (lastH2.children || (lastH2.children = [])).push(h)
    }
  })
  return copies.filter((h) => h.level === 2)
}

export function resolveNavLinkItem(linkItem: LegacyNavItem): ResolvedNavLinkItem {
  return Object.assign({}, linkItem, {
    type: linkItem.items && linkItem.items.length ? 'links' as const : 'link' as const,
  })
}

export function resolveMatchingConfig<T>(
  regularPath: string,
  config: T[] | Record<string, T[]>,
): { base?: string, config?: T[] } {
  if (Array.isArray(config)) {
    return {
      base: '/',
      config,
    }
  }
  for (const base in config) {
    if (ensureEndingSlash(regularPath).indexOf(encodeURI(base)) === 0) {
      return {
        base,
        config: config[base],
      }
    }
  }
  return {}
}

export function ensureEndingSlash(path: string): string {
  return /(\.html|\/)$/.test(path)
    ? path
    : path + '/'
}

export function resolveItem(item: LegacySidebarItem, pages: LegacyPage[], base: string, groupDepth = 1): SidebarItem {
  if (typeof item === 'string') {
    return resolvePage(pages, item, base)
  } else if (Array.isArray(item)) {
    return Object.assign(resolvePage(pages, item[0], base), {
      title: item[1],
    })
  }
  if (groupDepth > 3) {
    console.error(
      '[vuepress] detected a too deep nested sidebar group.',
    )
  }
  const children = item.children || []
  if (children.length === 0 && item.path) {
    return Object.assign(resolvePage(pages, item.path, base), {
      title: item.title,
    })
  }
  return {
    type: 'group',
    path: item.path,
    title: item.title,
    sidebarDepth: item.sidebarDepth,
    children: children.map((child) => resolveItem(child, pages, base, groupDepth + 1)),
    collapsable: item.collapsable !== false,
  }
}

const trailingSlashRE = /\/?$/

function splitTarget(to: string): LegacyRoute {
  const index = to.indexOf('#')
  return index === -1
    ? { path: to, hash: '' }
    : { path: to.slice(0, index), hash: to.slice(index) }
}

export function isSameRoute(current: LegacyRoute, to: string): boolean {
  const target = splitTarget(to)
  return current.path.replace(trailingSlashRE, '') === target.path.replace(trailingSlashRE, '')
    && current.hash === target.hash
}

export function isIncludedRoute(current: LegacyRoute, to: string): boolean {
  const target = splitTarget(to)
  return current.path.replace(trailingSlashRE, '/').indexOf(target.path.replace(trailingSlashRE, '/')) === 0
    && (!target.hash || current.hash === target.hash)
}

export function routerLinkState(
  current: LegacyRoute,
  to: string,
  options: { exact?: boolean, activeClass?: string, exactActiveClass?: string } = {},
): RouterLinkState {
  const exactActiveClass = options.exactActiveClass ?? 'router-link-exact-active'
  const activeClass = options.activeClass ?? 'router-link-active'
  const flags: Record<string, boolean> = {}
  flags[exactActiveClass] = isSameRoute(current, to)
  flags[activeClass] = options.exact ? flags[exactActiveClass] : isIncludedRoute(current, to)
  return {
    classes: Object.keys(flags).filter((name) => name && flags[name]),
    ariaCurrent: flags[exactActiveClass] ? 'page' : undefined,
  }
}

export function routerLinkAttrs(state: RouterLinkState): { class?: string[], 'aria-current'?: 'page' } {
  return {
    ...(state.classes.length ? { class: state.classes } : {}),
    ...(state.ariaCurrent ? { 'aria-current': state.ariaCurrent } : {}),
  }
}
