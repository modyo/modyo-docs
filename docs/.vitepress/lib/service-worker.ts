import {
  createBrowserEnv,
  register,
  unregisterAll,
  type BrowserLike,
  type RegistrationLike,
  type ServiceWorkerHooks,
} from './register-service-worker.ts'

export const SERVICE_WORKER_FILE = 'service-worker.js'

export const UPDATE_POPUP = {
  message: 'New content is available.',
  buttonText: 'Refresh',
}

export interface Logger {
  log(...args: unknown[]): void
  error(...args: unknown[]): void
}

export interface MessageChannelLike {
  port1: { onmessage: ((event: { data: { error: unknown } }) => void) | null }
  port2: unknown
}

export interface UpdateEvent {
  skipWaiting(): Promise<unknown>
}

export interface Signal<T> {
  get(): T
  set(value: T): void
  subscribe(listener: (value: T) => void): () => void
}

export interface ServiceWorkerWindow extends BrowserLike {
  MessageChannel: new () => MessageChannelLike
}

export function createSignal<T>(initial: T): Signal<T> {
  let value = initial
  const listeners = new Set<(value: T) => void>()
  return {
    get: () => value,
    set: (next) => {
      value = next
      listeners.forEach((listener) => listener(next))
    },
    subscribe: (listener) => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
  }
}

export const swUpdateEvent = createSignal<UpdateEvent | null>(null)

export function watchSignal<T>(signal: Signal<T>, listener: (value: T) => void): () => void {
  listener(signal.get())
  return signal.subscribe(listener)
}

export function createUpdateEvent(
  registration: RegistrationLike,
  logger: Logger,
  createChannel: () => MessageChannelLike,
): UpdateEvent {
  return {
    skipWaiting: () => {
      const worker = registration.waiting
      if (!worker) return Promise.resolve()

      logger.log('[vuepress:sw] Doing worker.skipWaiting().')
      return new Promise((resolve, reject) => {
        const channel = createChannel()
        channel.port1.onmessage = (event) => {
          logger.log('[vuepress:sw] Done worker.skipWaiting().')
          if (event.data.error) reject(event.data.error)
          else resolve(event.data)
        }
        worker.postMessage({ type: 'skip-waiting' }, [channel.port2])
      })
    },
  }
}

export function createServiceWorkerHooks(
  signal: Signal<UpdateEvent | null>,
  logger: Logger,
  createChannel: () => MessageChannelLike,
): ServiceWorkerHooks {
  return {
    ready: () => logger.log('[vuepress:sw] Service worker is active.'),
    cached: () => logger.log('[vuepress:sw] Content has been cached for offline use.'),
    updated: (registration) => {
      logger.log('[vuepress:sw] Content updated.')
      signal.set(createUpdateEvent(registration, logger, createChannel))
    },
    offline: () => logger.log('[vuepress:sw] No internet connection found. App is running in offline mode.'),
    error: (error) => logger.error('[vuepress:sw] Error during service worker registration:', error),
  }
}

export function setupServiceWorker(
  win: ServiceWorkerWindow,
  base: string,
  logger: Logger,
  signal: Signal<UpdateEvent | null> = swUpdateEvent,
): Promise<void> {
  const hooks = createServiceWorkerHooks(signal, logger, () => new win.MessageChannel())
  return register(`${base}${SERVICE_WORKER_FILE}`, hooks, createBrowserEnv(win))
}

export function teardownServiceWorker(win: BrowserLike, logger: Logger): Promise<void> {
  return unregisterAll(win.navigator.serviceWorker).catch((error) =>
    logger.error('[vuepress:sw] Error during service worker unregistration:', error),
  )
}

export function applyUpdate(signal: Signal<UpdateEvent | null>, reload: () => void): Promise<void> {
  const event = signal.get()
  if (!event) return Promise.resolve()
  signal.set(null)
  return event.skipWaiting().then(() => reload())
}
