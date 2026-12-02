import type { LegacyState } from './theme-layout.ts'
import type { LegacyNavItem } from './legacy-navigation.ts'
import type { ResolvedNavLinkItem } from './theme-util.ts'
import { ensureExt, isExternal, isMailto, isTel, resolveNavLinkItem } from './theme-util.ts'

export interface UserNavLink extends ResolvedNavLinkItem {
  items: ResolvedNavLinkItem[]
}

export interface ExternalLinkAttrs {
  target: string | undefined
  rel: string | undefined
}

export function resolveNav(state: LegacyState): LegacyNavItem[] {
  const userNav = state.themeLocale.nav || []
  const { locales } = state
  if (locales && Object.keys(locales).length > 1) {
    const currentLink = state.page.path
    const languageDropdown: LegacyNavItem = {
      text: state.themeLocale.selectText || 'Languages',
      ariaLabel: state.themeLocale.ariaLabel || 'Select language',
      items: Object.keys(locales).map((path) => {
        const locale = locales[path]
        const text = locale.label || locale.lang
        let link: string
        if (locale.lang === state.lang) {
          link = currentLink
        } else {
          link = currentLink.replace(state.localePath, path)
          if (!state.routes.some((route) => route === link)) {
            link = path
          }
        }
        return { text, link }
      }),
    }
    return [...userNav, languageDropdown]
  }
  return userNav
}

export function resolveUserLinks(nav: LegacyNavItem[] | undefined): UserNavLink[] {
  return (nav || []).map((link) => Object.assign(resolveNavLinkItem(link), {
    items: (link.items || []).map(resolveNavLinkItem),
  }))
}

export function navLinkTarget(item: LegacyNavItem): string {
  return ensureExt(item.link ?? '')
}

export function isExactNavLink(link: string, locales: Record<string, unknown> | undefined): boolean {
  if (locales) {
    return Object.keys(locales).some((rootLink) => rootLink === link)
  }
  return link === '/'
}

export function isInternalNavLink(link: string): boolean {
  return !isExternal(link)
}

export function externalLinkAttrs(link: string): ExternalLinkAttrs {
  const plain = isMailto(link) || isTel(link)
  return {
    target: plain ? undefined : '_blank',
    rel: plain ? undefined : 'noopener noreferrer',
  }
}

export function isLastItemOfArray<T>(item: T, array: T[] | undefined): boolean {
  return Boolean(array && array.length) && (array as T[])[(array as T[]).length - 1] === item
}

export function dropdownAriaLabel(item: LegacyNavItem): string {
  return item.ariaLabel || item.text
}
