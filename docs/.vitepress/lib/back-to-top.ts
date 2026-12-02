export const BACK_TO_TOP_THRESHOLD = 300
export const SCROLL_DEBOUNCE = 100

export interface ScrollSource {
  pageYOffset: number
  document: { documentElement: { scrollTop: number }; body: { scrollTop: number } }
}

export interface Timers {
  setTimeout(handler: () => void, timeout: number): unknown
  clearTimeout(id: unknown): void
}

export function getScrollTop(win: ScrollSource): number {
  return win.pageYOffset || win.document.documentElement.scrollTop || win.document.body.scrollTop || 0
}

export function isPastThreshold(scrollTop: number | null, threshold: number): boolean {
  return scrollTop !== null && scrollTop > threshold
}

export interface Debounced {
  (): void
  cancel(): void
}

export function debounce(fn: () => void, wait: number, timers: Timers): Debounced {
  let timer: unknown = null
  const cancel = () => {
    if (timer !== null) timers.clearTimeout(timer)
    timer = null
  }
  const debounced = () => {
    cancel()
    timer = timers.setTimeout(() => {
      timer = null
      fn()
    }, wait)
  }
  return Object.assign(debounced, { cancel })
}

export interface ScrollTarget extends ScrollSource, Timers {
  addEventListener(type: 'scroll', listener: () => void): void
  removeEventListener(type: 'scroll', listener: () => void): void
}

export function watchScrollTop(win: ScrollTarget, onChange: (scrollTop: number) => void): () => void {
  onChange(getScrollTop(win))
  const listener = debounce(() => onChange(getScrollTop(win)), SCROLL_DEBOUNCE, win)
  win.addEventListener('scroll', listener)
  return () => {
    win.removeEventListener('scroll', listener)
    listener.cancel()
  }
}
