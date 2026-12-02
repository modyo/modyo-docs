import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { mkdir, mkdtemp, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import type { GenerateSWOptions } from 'workbox-build'
import { generateServiceWorker, serviceWorkerOptions, SKIP_WAITING_SCRIPT, SW_GLOB_PATTERNS } from './pwa.ts'

async function withOutDir(run: (outDir: string) => Promise<void>) {
  const outDir = await mkdtemp(join(tmpdir(), 'modyo-docs-sw-'))
  try {
    await run(outDir)
  } finally {
    await rm(outDir, { recursive: true, force: true })
  }
}

describe('serviceWorkerOptions', () => {
  it('precaches the same files as the VuePress PWA plugin', () => {
    assert.deepEqual(SW_GLOB_PATTERNS, ['**/*.{js,css,html,png,jpg,jpeg,gif,svg,woff,woff2,eot,ttf,otf}'])
    assert.deepEqual(serviceWorkerOptions('/site/dist'), {
      swDest: '/site/dist/service-worker.js',
      globDirectory: '/site/dist',
      globPatterns: SW_GLOB_PATTERNS,
      sourcemap: false,
    })
  })
})

describe('SKIP_WAITING_SCRIPT', () => {
  it('answers the skip-waiting message through the reply port', async () => {
    const listeners: ((event: unknown) => void)[] = []
    const replies: unknown[] = []
    const waits: Promise<unknown>[] = []
    let skipped = 0
    const self = {
      skipWaiting: async () => {
        skipped += 1
      },
    }
    const addEventListener = (type: string, listener: (event: unknown) => void) => {
      if (type === 'message') listeners.push(listener)
    }
    new Function('addEventListener', 'self', SKIP_WAITING_SCRIPT)(addEventListener, self)

    const event = (data: unknown, port: unknown) => ({
      data,
      ports: port ? [port] : [],
      waitUntil: (promise: Promise<unknown>) => waits.push(promise),
    })
    const port = { postMessage: (message: unknown) => replies.push(message) }
    listeners[0](event({ type: 'other' }, port))
    listeners[0](event({ type: 'skip-waiting' }, null))
    listeners[0](event({ type: 'skip-waiting' }, port))
    await Promise.all(waits)

    assert.equal(skipped, 1)
    assert.deepEqual(replies, [{ error: null }])
  })

  it('reports skip-waiting failures to the page', async () => {
    const listeners: ((event: unknown) => void)[] = []
    const replies: unknown[] = []
    const waits: Promise<unknown>[] = []
    const self = { skipWaiting: () => Promise.reject('denied') }
    new Function('addEventListener', 'self', SKIP_WAITING_SCRIPT)(
      (_type: string, listener: (event: unknown) => void) => listeners.push(listener),
      self,
    )

    listeners[0]({
      data: { type: 'skip-waiting' },
      ports: [{ postMessage: (message: unknown) => replies.push(message) }],
      waitUntil: (promise: Promise<unknown>) => waits.push(promise),
    })
    await Promise.all(waits)

    assert.deepEqual(replies, [{ error: 'denied' }])
  })
})

describe('generateServiceWorker', () => {
  it('generates the worker and appends the skip-waiting handler', async () => {
    await withOutDir(async (outDir) => {
      const calls: GenerateSWOptions[] = []
      const generate = async (options: GenerateSWOptions) => {
        calls.push(options)
        await writeFile(options.swDest, 'generated;\n')
      }

      await generateServiceWorker({ outDir }, generate)

      assert.deepEqual(calls, [serviceWorkerOptions(outDir)])
      assert.equal(await readFile(join(outDir, 'service-worker.js'), 'utf8'), `generated;\n${SKIP_WAITING_SCRIPT}`)
    })
  })

  it('builds a working Workbox service worker by default', async () => {
    await withOutDir(async (outDir) => {
      await mkdir(join(outDir, 'es', 'platform'), { recursive: true })
      await writeFile(join(outDir, 'index.html'), '<html></html>')
      await writeFile(join(outDir, 'es', 'platform', 'index.html'), '<html></html>')
      await writeFile(join(outDir, 'notes.txt'), 'ignored')

      await generateServiceWorker({ outDir })

      const worker = await readFile(join(outDir, 'service-worker.js'), 'utf8')
      const files = await readdir(outDir)
      assert.ok(worker.includes('"url":"index.html"') || worker.includes('url:"index.html"'))
      assert.ok(worker.includes('es/platform/index.html'))
      assert.ok(!worker.includes('notes.txt'))
      assert.ok(!worker.includes('"service-worker.js"'))
      assert.ok(worker.endsWith(SKIP_WAITING_SCRIPT))
      assert.ok(files.some((file) => /^workbox-[\w]+\.js$/.test(file)))
      assert.ok(!files.some((file) => file.endsWith('.map')))
    })
  })
})
