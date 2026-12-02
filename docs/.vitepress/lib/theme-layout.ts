import type { ComputedRef, InjectionKey } from 'vue'
import type { LegacyLocaleTheme, LegacyThemeConfig } from './legacy-navigation.ts'
import type { LegacyHeader, LegacyPage, LegacyRoute, SidebarItem, SidebarPageContext } from './theme-util.ts'
import { resolveSidebarItems } from './theme-util.ts'

export const MOBILE_DESKTOP_BREAKPOINT = 719
export const SWIPE_THRESHOLD = 40
export const SWIPE_EDGE = 80

export const NOT_FOUND_MESSAGES = [
  `There's nothing here.`,
  `How did we get here?`,
  `That's a Four-Oh-Four.`,
  `Looks like we've got some broken links.`,
]

export const GTM_NOSCRIPT = '<iframe src="//www.googletagmanager.com/ns.html?id=GTM-MW9VKMC" height="0" width="0" style="display:none;visibility:hidden"></iframe>'

export interface LegacyPageData {
  relativePath: string
  title: string
  frontmatter: Record<string, any>
  headers?: LegacyHeader[]
}

export interface LegacyState {
  route: LegacyRoute
  page: SidebarPageContext & { regularPath: string }
  localePath: string
  lang: string
  locales: Record<string, LegacyLocaleTheme>
  themeLocale: Partial<LegacyLocaleTheme>
  pages: LegacyPage[]
  routes: string[]
}

export interface LegacyThemeData {
  logo?: string
  navbar?: boolean
  repo?: string
  nav?: unknown[]
  search?: { provider?: string, options?: AlgoliaOptions }
}

interface AlgoliaOptions {
  apiKey?: string
  indexName?: string
}

export interface TouchPoint {
  x: number
  y: number
}

export const LEGACY_STATE: InjectionKey<ComputedRef<LegacyState>> = Symbol('legacy-state')

export interface TransitionElement {
  scrollHeight: number
  style: { height: string }
}

export function pagePath(relativePath: string): string {
  return '/' + relativePath
    .replace(/(^|\/)(index|README)\.md$/, '$1')
    .replace(/\.md$/, '.html')
}

export function decodeHash(hash: string): string {
  try {
    return decodeURIComponent(hash)
  } catch {
    return hash
  }
}

export function resolveLocalePath(path: string, localePaths: string[]): string {
  return [...localePaths]
    .sort((a, b) => b.length - a.length)
    .find((localePath) => path.startsWith(localePath)) ?? '/'
}

export function resolveLegacyState(
  pageData: LegacyPageData,
  legacy: LegacyThemeConfig | undefined,
): LegacyState {
  const config = legacy ?? { locales: {}, routes: [] }
  const path = pagePath(pageData.relativePath)
  const headers = pageData.headers && pageData.headers.length ? pageData.headers : undefined
  const localePath = resolveLocalePath(path, Object.keys(config.locales))
  const themeLocale: Partial<LegacyLocaleTheme> = config.locales[localePath] ?? {}
  return {
    route: { path, hash: '' },
    page: { path, regularPath: path, title: pageData.title, frontmatter: pageData.frontmatter, headers },
    localePath,
    lang: themeLocale.lang ?? '',
    locales: config.locales,
    themeLocale,
    pages: config.routes.map((route) => (route === path
      ? { path: route, regularPath: route, headers }
      : { path: route, regularPath: route })),
    routes: config.routes,
  }
}

export function withRouteHash(state: LegacyState, hash: string): LegacyState {
  return { ...state, route: { path: state.route.path, hash } }
}

export function resolveLegacySidebarItems(state: LegacyState): SidebarItem[] {
  return resolveSidebarItems(
    state.page,
    state.page.regularPath,
    { pages: state.pages, themeConfig: { locales: state.locales } },
    state.localePath,
  )
}

export function shouldShowNavbar(
  frontmatter: Record<string, unknown>,
  themeConfig: LegacyThemeData,
  title: string,
  localeNav: unknown[] | undefined,
): boolean {
  if (frontmatter.navbar === false || themeConfig.navbar === false) {
    return false
  }
  return Boolean(title || themeConfig.logo || themeConfig.repo || themeConfig.nav || localeNav)
}

export function shouldShowSidebar(frontmatter: Record<string, unknown>, sidebarItems: SidebarItem[]): boolean {
  return !frontmatter.home && frontmatter.sidebar !== false && sidebarItems.length > 0
}

export function pageClasses(
  showNavbar: boolean,
  sidebarOpen: boolean,
  showSidebar: boolean,
  userPageClass: unknown,
): unknown[] {
  return [
    {
      'no-navbar': !showNavbar,
      'sidebar-open': sidebarOpen,
      'no-sidebar': !showSidebar,
    },
    userPageClass,
  ]
}

export function nextSidebarState(current: boolean, to?: unknown): boolean {
  return typeof to === 'boolean' ? to : !current
}

export function resolveSwipe(start: TouchPoint, end: TouchPoint): boolean | undefined {
  const dx = end.x - start.x
  const dy = end.y - start.y
  if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > SWIPE_THRESHOLD) {
    return dx > 0 && start.x <= SWIPE_EDGE
  }
  return undefined
}

export function linksWrapMaxWidth(
  clientWidth: number,
  navbarWidth: number,
  paddingLeft: string,
  paddingRight: string,
  siteNameWidth: number | undefined,
): number | null {
  if (clientWidth < MOBILE_DESKTOP_BREAKPOINT) {
    return null
  }
  return navbarWidth - (parseInt(paddingLeft) + parseInt(paddingRight)) - (siteNameWidth || 0)
}

export function linksWrapAttrs(maxWidth: number | null): { style?: Record<string, string> } {
  return maxWidth ? { style: { 'max-width': maxWidth + 'px' } } : {}
}

export function isAlgoliaSearch(themeConfig: LegacyThemeData): boolean {
  const search = themeConfig.search
  return search?.provider === 'algolia' && Boolean(search.options?.apiKey && search.options.indexName)
}

export function shouldShowSearch(themeConfig: LegacyThemeData, state: LegacyState): boolean {
  return isAlgoliaSearch(themeConfig) && state.page.path !== state.localePath
}

export function pickNotFoundMessage(random: number): string {
  return NOT_FOUND_MESSAGES[Math.floor(random * NOT_FOUND_MESSAGES.length)]
}

export function appendGtmNoscript(doc: Pick<Document, 'createElement' | 'body'>): void {
  const gtmScript = doc.createElement('noscript')
  gtmScript.innerHTML = GTM_NOSCRIPT
  doc.body.appendChild(gtmScript)
}

export function routeKey(route: LegacyRoute): string {
  return route.path + route.hash
}

export function setTransitionHeight(element: TransitionElement): void {
  element.style.height = element.scrollHeight + 'px'
}

export function unsetTransitionHeight(element: TransitionElement): void {
  element.style.height = ''
}
