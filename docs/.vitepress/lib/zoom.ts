import { chainHook, type RouterLike } from './router-hooks.ts'

export const ZOOM_SELECTOR = '.theme-default-content :not(a) > img'
export const ZOOM_DELAY = 1000

export interface Detachable {
  detach(): unknown
}

export interface ZoomWindow {
  setTimeout(handler: () => void, timeout: number): unknown
  addEventListener(type: 'hashchange', listener: () => void): void
}

export function setupZoom(router: RouterLike, createZoom: (selector: string) => Detachable, win: ZoomWindow): void {
  let zoom: Detachable | null = null

  const updateZoom = () => {
    win.setTimeout(() => {
      zoom?.detach()
      zoom = createZoom(ZOOM_SELECTOR)
    }, ZOOM_DELAY)
  }

  chainHook(router, 'onAfterRouteChange', updateZoom)
  win.addEventListener('hashchange', updateZoom)
}
