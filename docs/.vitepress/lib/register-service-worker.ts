export interface WaitingWorkerLike {
  postMessage(message: unknown, transfer: unknown[]): void
}

export interface InstallingWorkerLike {
  state: string
  onstatechange: (() => void) | null
}

export interface RegistrationLike {
  waiting: WaitingWorkerLike | null
  installing: InstallingWorkerLike | null
  onupdatefound: (() => void) | null
  unregister(): unknown
}

export interface ServiceWorkerContainerLike {
  controller: unknown
  ready: Promise<RegistrationLike>
  register(url: string): Promise<RegistrationLike>
  getRegistrations(): Promise<readonly RegistrationLike[]>
}

export interface ResponseLike {
  status: number
  headers: { get(name: string): string | null }
}

export interface ServiceWorkerEnv {
  serviceWorker?: ServiceWorkerContainerLike
  hostname: string
  isOnline(): boolean
  windowLoaded: Promise<unknown>
  fetch(url: string): Promise<ResponseLike>
}

export interface ServiceWorkerHooks {
  ready?(registration: RegistrationLike): void
  cached?(registration: RegistrationLike): void
  updated?(registration: RegistrationLike): void
  offline?(): void
  error?(error: unknown): void
}

export interface BrowserLike {
  navigator: { serviceWorker?: ServiceWorkerContainerLike; onLine: boolean }
  location: { hostname: string }
  document: { readyState: string }
  addEventListener(type: 'load', listener: () => void, options: { once: boolean }): void
  fetch(url: string): Promise<ResponseLike>
}

type Emit = <K extends keyof ServiceWorkerHooks>(hook: K, ...args: Parameters<NonNullable<ServiceWorkerHooks[K]>>) => void

export function isLocalhost(hostname: string): boolean {
  return (
    hostname === 'localhost' ||
    hostname === '[::1]' ||
    /^127(?:\.(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)){3}$/.test(hostname)
  )
}

export function createBrowserEnv(win: BrowserLike): ServiceWorkerEnv {
  return {
    serviceWorker: win.navigator.serviceWorker,
    hostname: win.location.hostname,
    isOnline: () => win.navigator.onLine,
    windowLoaded:
      win.document.readyState === 'complete'
        ? Promise.resolve()
        : new Promise<void>((resolve) => win.addEventListener('load', () => resolve(), { once: true })),
    fetch: (url) => win.fetch(url),
  }
}

export async function register(swUrl: string, hooks: ServiceWorkerHooks, env: ServiceWorkerEnv): Promise<void> {
  const container = env.serviceWorker
  if (!container) return

  const emit: Emit = (hook, ...args) => {
    const handler = hooks[hook] as ((...params: unknown[]) => void) | undefined
    handler?.(...args)
  }

  await env.windowLoaded

  const registration = isLocalhost(env.hostname)
    ? checkValidServiceWorker(swUrl, container, env, emit)
    : registerValidSW(swUrl, container, env, emit)

  const ready = container.ready
    .then((activeRegistration) => emit('ready', activeRegistration))
    .catch((error) => handleError(env, emit, error))

  await Promise.all([registration, ready])
}

function handleError(env: ServiceWorkerEnv, emit: Emit, error: unknown): void {
  if (!env.isOnline()) emit('offline')
  emit('error', error)
}

function registerValidSW(
  swUrl: string,
  container: ServiceWorkerContainerLike,
  env: ServiceWorkerEnv,
  emit: Emit,
): Promise<void> {
  return container
    .register(swUrl)
    .then((registration) => {
      if (registration.waiting) {
        emit('updated', registration)
        return
      }
      registration.onupdatefound = () => {
        const installingWorker = registration.installing
        if (!installingWorker) return
        installingWorker.onstatechange = () => {
          if (installingWorker.state !== 'installed') return
          if (container.controller) emit('updated', registration)
          else emit('cached', registration)
        }
      }
    })
    .catch((error) => handleError(env, emit, error))
}

function checkValidServiceWorker(
  swUrl: string,
  container: ServiceWorkerContainerLike,
  env: ServiceWorkerEnv,
  emit: Emit,
): Promise<void> {
  return env
    .fetch(swUrl)
    .then((response) => {
      const contentType = response.headers.get('content-type')
      if (response.status === 404) {
        emit('error', new Error(`Service worker not found at ${swUrl}`))
        return unregister(container, env, emit)
      }
      if (!contentType?.includes('javascript')) {
        emit('error', new Error(`Expected ${swUrl} to have javascript content-type, but received ${contentType}`))
        return unregister(container, env, emit)
      }
      return registerValidSW(swUrl, container, env, emit)
    })
    .catch((error) => handleError(env, emit, error))
}

function unregister(container: ServiceWorkerContainerLike, env: ServiceWorkerEnv, emit: Emit): Promise<void> {
  return container.ready
    .then((registration) => {
      registration.unregister()
    })
    .catch((error) => handleError(env, emit, error))
}

export async function unregisterAll(container: ServiceWorkerContainerLike | undefined): Promise<void> {
  if (!container) return
  const registrations = await container.getRegistrations()
  await Promise.all(registrations.map((registration) => registration.unregister()))
}
