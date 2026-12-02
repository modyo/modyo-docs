import type { LegacyHeader, LegacyPage, LegacyRoute, SidebarItem } from './theme-util.ts'
import { groupHeaders, hashRE, isActive, resolvePage, routerLinkState } from './theme-util.ts'

export interface SidebarAnchor {
  to: string
  text: string
  active: boolean
  ariaCurrent: 'page' | undefined
}

export interface SidebarSubHeader extends SidebarAnchor {
  children: SidebarSubHeader[] | null
}

export interface SidebarLinkView {
  external: boolean
  link: SidebarAnchor
  children: SidebarSubHeader[] | null
}

export interface PageLinkThemeConfig {
  nextLinks?: unknown
  prevLinks?: unknown
}

export interface PageLinkContext {
  themeConfig: PageLinkThemeConfig
  frontmatter: Record<string, unknown>
  page: { path: string }
  routePath: string
  pages: LegacyPage[]
  sidebarItems: SidebarItem[]
}

export interface PageLinkType {
  resolveLink: (page: { path: string }, items: SidebarItem[]) => SidebarItem | undefined
  getThemeLinkConfig: (themeConfig: PageLinkThemeConfig) => unknown
  getPageLinkConfig: (frontmatter: Record<string, unknown>) => unknown
}

export function descendantIsActive(route: LegacyRoute, item: SidebarItem): boolean {
  if (item.type === 'group') {
    if (item.path && isActive(route, item.path)) {
      return true
    }
    return (item.children || []).some((child) => {
      if (child.type === 'group') {
        return descendantIsActive(route, child)
      }
      return child.type === 'page' && isActive(route, child.path)
    })
  }
  return false
}

export function resolveOpenGroupIndex(route: LegacyRoute, items: SidebarItem[]): number {
  for (let i = 0; i < items.length; i++) {
    if (descendantIsActive(route, items[i])) {
      return i
    }
  }
  return -1
}

export function toggleGroupIndex(route: LegacyRoute, items: SidebarItem[], index: number, openGroupIndex: number): number {
  const item = items[index]
  if (item && item.type === 'group' && descendantIsActive(route, item)) {
    return index
  }
  return index === openGroupIndex ? -1 : index
}

export function hasActiveChild(route: LegacyRoute, item: SidebarItem, depth: number): boolean {
  if (depth === 0) return false
  if (!item.children) return false
  return item.children.some((child) => Boolean(child.path) && isActive(route, child.path))
}

export function sidebarGroupClasses(collapsable: boolean, depth: number): unknown[] {
  return [
    {
      collapsable,
      'is-sub-group': depth !== 0,
    },
    `depth-${depth}`,
  ]
}

export function arrowClass(open: boolean): string {
  return open ? 'down' : 'right'
}

export function resolveMaxDepth(depths: (number | undefined)[]): number {
  return [...depths, 1].find((depth) => depth !== undefined) as number
}

function anchor(route: LegacyRoute, to: string, text: string, active: boolean): SidebarAnchor {
  return {
    to,
    text,
    active,
    ariaCurrent: routerLinkState(route, to, { activeClass: '', exactActiveClass: '' }).ariaCurrent,
  }
}

export function resolveSubHeaders(
  children: LegacyHeader[] | SidebarItem[] | undefined,
  path: string,
  route: LegacyRoute,
  maxDepth: number,
  depth = 1,
): SidebarSubHeader[] | null {
  if (!children || depth > maxDepth) return null
  return (children as LegacyHeader[]).map((c) => {
    const to = path + '#' + c.slug
    return {
      ...anchor(route, to, c.title, isActive(route, to)),
      children: resolveSubHeaders(c.children, path, route, maxDepth, depth + 1),
    }
  })
}

export function resolveSidebarLink(
  item: SidebarItem,
  route: LegacyRoute,
  maxDepth: number,
  displayAllHeaders: boolean,
): SidebarLinkView {
  const path = item.path ?? ''
  const selfActive = isActive(route, path)
  const active = item.type === 'auto'
    ? selfActive || (item.children || []).some((c) => isActive(route, item.basePath + '#' + c.slug))
    : selfActive
  const external = item.type === 'external'
  const link = anchor(route, path, item.title || path, active)

  if (item.type === 'auto') {
    return { external, link, children: resolveSubHeaders(item.children, item.basePath ?? '', route, maxDepth) }
  } else if ((active || displayAllHeaders) && item.headers && !hashRE.test(path)) {
    return { external, link, children: resolveSubHeaders(groupHeaders(item.headers), path, route, maxDepth) }
  }
  return { external, link, children: null }
}

function find(page: { path: string }, items: SidebarItem[], offset: number): SidebarItem | undefined {
  const res: SidebarItem[] = []
  flatten(items, res)
  for (let i = 0; i < res.length; i++) {
    const cur = res[i]
    if (cur.type === 'page' && cur.path === decodeURIComponent(page.path)) {
      return res[i + offset]
    }
  }
  return undefined
}

function flatten(items: SidebarItem[], res: SidebarItem[]): void {
  for (let i = 0, l = items.length; i < l; i++) {
    if (items[i].type === 'group') {
      flatten(items[i].children || [], res)
    } else {
      res.push(items[i])
    }
  }
}

export function resolvePrev(page: { path: string }, items: SidebarItem[]): SidebarItem | undefined {
  return find(page, items, -1)
}

export function resolveNext(page: { path: string }, items: SidebarItem[]): SidebarItem | undefined {
  return find(page, items, 1)
}

export const LINK_TYPES: Record<'NEXT' | 'PREV', PageLinkType> = {
  NEXT: {
    resolveLink: resolveNext,
    getThemeLinkConfig: ({ nextLinks }) => nextLinks,
    getPageLinkConfig: (frontmatter) => frontmatter.next,
  },
  PREV: {
    resolveLink: resolvePrev,
    getThemeLinkConfig: ({ prevLinks }) => prevLinks,
    getPageLinkConfig: (frontmatter) => frontmatter.prev,
  },
}

export function resolvePageLink(linkType: PageLinkType, context: PageLinkContext): SidebarItem | undefined {
  const { resolveLink, getThemeLinkConfig, getPageLinkConfig } = linkType
  const themeLinkConfig = getThemeLinkConfig(context.themeConfig)
  const pageLinkConfig = getPageLinkConfig(context.frontmatter)
  const link = pageLinkConfig === undefined || pageLinkConfig === null ? themeLinkConfig : pageLinkConfig

  if (link === false) {
    return undefined
  } else if (typeof link === 'string') {
    return resolvePage(context.pages, link, context.routePath)
  }
  return resolveLink(context.page, context.sidebarItems)
}
