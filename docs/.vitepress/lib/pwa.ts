import { appendFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import type { SiteConfig } from 'vitepress'
import type { GenerateSWOptions } from 'workbox-build'
import { SERVICE_WORKER_FILE } from './service-worker.ts'

export const SW_GLOB_PATTERNS = ['**/*.{js,css,html,png,jpg,jpeg,gif,svg,woff,woff2,eot,ttf,otf}']

export const SKIP_WAITING_SCRIPT = `addEventListener('message', event => {
  const replyPort = event.ports[0]
  const message = event.data
  if (replyPort && message && message.type === 'skip-waiting') {
    event.waitUntil(
      self.skipWaiting().then(
        () => replyPort.postMessage({ error: null }),
        error => replyPort.postMessage({ error })
      )
    )
  }
})
`

export type GenerateSW = (options: GenerateSWOptions) => Promise<unknown>

export function serviceWorkerOptions(outDir: string): GenerateSWOptions {
  return {
    swDest: resolve(outDir, SERVICE_WORKER_FILE),
    globDirectory: outDir,
    globPatterns: SW_GLOB_PATTERNS,
    sourcemap: false,
  }
}

export async function generateServiceWorker(siteConfig: Pick<SiteConfig, 'outDir'>, generate?: GenerateSW): Promise<void> {
  const options = serviceWorkerOptions(siteConfig.outDir)
  const generateSW = generate ?? (await import('workbox-build')).generateSW
  await generateSW(options)
  await appendFile(options.swDest, SKIP_WAITING_SCRIPT)
}
