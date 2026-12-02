export type RouteHook = (href: string) => unknown

export type RouteHookName = 'onBeforeRouteChange' | 'onBeforePageLoad' | 'onAfterPageLoad' | 'onAfterRouteChange'

export interface RouterLike {
  route: { path: string }
  onBeforeRouteChange?: RouteHook
  onBeforePageLoad?: RouteHook
  onAfterPageLoad?: RouteHook
  onAfterRouteChange?: RouteHook
  onAfterRouteChanged?: RouteHook
}

const fakeHost = 'http://a.com'

export function hrefPathname(href: string): string {
  return new URL(href, fakeHost).pathname
}

export function chainHook(router: RouterLike, name: RouteHookName, hook: RouteHook): void {
  const previous = name === 'onAfterRouteChange' ? (router.onAfterRouteChange ?? router.onAfterRouteChanged) : router[name]

  router[name] = async (href: string) => {
    if (previous && (await previous(href)) === false) return false
    return hook(href)
  }
}
