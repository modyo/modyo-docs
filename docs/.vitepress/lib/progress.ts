import { chainHook, hrefPathname, type RouterLike } from './router-hooks.ts'

export interface ProgressBar {
  configure(options: { showSpinner: boolean }): unknown
  start(): unknown
  done(): unknown
}

export function setupProgress(router: RouterLike, progress: ProgressBar): void {
  progress.configure({ showSpinner: false })

  const loadedPaths = new Set<string>()
  let ready = false

  chainHook(router, 'onBeforePageLoad', (href) => {
    const path = hrefPathname(href)
    if (ready && path !== router.route.path && !loadedPaths.has(path)) progress.start()
  })

  chainHook(router, 'onAfterRouteChange', (href) => {
    const path = hrefPathname(href)
    if (path !== router.route.path) return
    loadedPaths.add(path)
    ready = true
    progress.done()
  })
}
