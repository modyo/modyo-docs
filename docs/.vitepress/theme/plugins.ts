import mediumZoom from 'medium-zoom'
import NProgress from 'nprogress'
import { inBrowser, type EnhanceAppContext } from 'vitepress'
import { installPlugins, type PluginWindow } from '../lib/client-plugins'

export function setupPlugins({ router, siteData }: EnhanceAppContext): void {
  installPlugins(router, {
    browser: inBrowser,
    production: import.meta.env.PROD,
    base: siteData.value.base,
    win: globalThis as unknown as PluginWindow,
    progress: NProgress,
    createZoom: mediumZoom,
    logger: console,
  })
}
