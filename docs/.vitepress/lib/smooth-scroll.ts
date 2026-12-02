export const NAVBAR_HEIGHT_REM = 4
export const HEADING_GAP_REM = 1

export function headingScrollOffset(rootFontSize: number): number {
  return Math.trunc((NAVBAR_HEIGHT_REM + HEADING_GAP_REM) * rootFontSize)
}

export const SCROLL_OFFSET = headingScrollOffset(16)

export interface ScrollWindow {
  history: { scrollRestoration?: string }
}

export function setupSmoothScroll(win: ScrollWindow): void {
  if ('scrollRestoration' in win.history) win.history.scrollRestoration = 'manual'
}
