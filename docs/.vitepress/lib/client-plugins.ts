import { setupProgress, type ProgressBar } from './progress.ts'
import type { RouterLike } from './router-hooks.ts'
import { setupServiceWorker, teardownServiceWorker, type Logger, type ServiceWorkerWindow } from './service-worker.ts'
import { setupSmoothScroll, type ScrollWindow } from './smooth-scroll.ts'
import { setupZoom, type Detachable, type ZoomWindow } from './zoom.ts'

export type PluginWindow = ZoomWindow & ScrollWindow & ServiceWorkerWindow

export interface PluginOptions {
  browser: boolean
  production: boolean
  base: string
  win: PluginWindow
  progress: ProgressBar
  createZoom: (selector: string) => Detachable
  logger: Logger
}

export function installPlugins(router: RouterLike, options: PluginOptions): void {
  if (!options.browser) return

  setupProgress(router, options.progress)
  setupZoom(router, options.createZoom, options.win)
  setupSmoothScroll(options.win)

  if (options.production) void setupServiceWorker(options.win, options.base, options.logger)
  else void teardownServiceWorker(options.win, options.logger)
}
