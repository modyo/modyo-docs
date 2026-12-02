export const SEARCH_BUTTON_SELECTOR = '.DocSearch-Button'
export const PRELOAD_SEARCH_ICON_SELECTOR = '.vp-icon'
export const SEARCH_INPUT_SELECTOR = '.DocSearch-Modal .DocSearch-Input'
export const SEARCH_POLL_ATTEMPTS = 625

const SUPPORT_URL = 'https://support.modyo.com/hc/'
const DEFAULT_HERO_TEXT = 'Hello'
const DEFAULT_TAGLINE = 'Welcome to your VuePress site'

interface LegacyMeta {
  name?: string
  content?: string
}

export interface HomeFrontmatter {
  heroText?: string
  tagline?: string
  metaTitle?: unknown
  description?: string
  meta?: unknown
  communityLang?: string
  communityURL?: string
}

export interface SearchKey {
  key: string
  ctrlKey: boolean
  metaKey: boolean
  altKey: boolean
  isComposing: boolean
}

export interface SearchButton {
  click(): void
  querySelector(selector: string): unknown
}

export interface SearchInput {
  value: string
  dispatchEvent(event: Event): boolean
}

export interface SearchKeydown extends SearchKey {
  target: unknown
  preventDefault(): void
}

export interface SearchRoot {
  querySelector(selector: string): unknown
}

export type Schedule = (callback: () => void) => void

export function resolveHeroText(frontmatter: HomeFrontmatter, siteTitle: string): string {
  if (frontmatter.heroText) return frontmatter.heroText
  const title = typeof frontmatter.metaTitle === 'string' ? frontmatter.metaTitle : siteTitle
  return title || DEFAULT_HERO_TEXT
}

export function resolveTagline(frontmatter: HomeFrontmatter, siteDescription: string): string {
  return frontmatter.tagline || resolveDescription(frontmatter, siteDescription) || DEFAULT_TAGLINE
}

function resolveDescription(frontmatter: HomeFrontmatter, siteDescription: string): string {
  const meta: LegacyMeta[] = Array.isArray(frontmatter.meta) ? frontmatter.meta : []
  const metaDescription = meta.find((entry) => entry.name === 'description')?.content
  return metaDescription || frontmatter.description || siteDescription || ''
}

export function supportUrl(frontmatter: HomeFrontmatter): string {
  return SUPPORT_URL + String(frontmatter.communityLang ?? '').toLowerCase()
}

export function communityUrl(frontmatter: HomeFrontmatter): string {
  return String(frontmatter.communityURL ?? '').toLowerCase()
}

export function isSearchTypingKey(event: SearchKey): boolean {
  if (event.ctrlKey || event.metaKey || event.altKey || event.isComposing) return false
  return event.key.length === 1 && event.key.trim() !== '' && event.key !== '/'
}

export function isPreloadSearchButton(button: SearchButton): boolean {
  return Boolean(button.querySelector(PRELOAD_SEARCH_ICON_SELECTOR))
}

export function closestSearchButton(target: unknown): SearchButton | null {
  const element = target as { closest?: (selector: string) => SearchButton | null } | null
  return typeof element?.closest === 'function' ? element.closest(SEARCH_BUTTON_SELECTOR) : null
}

export function waitFor<T>(find: () => T | null | undefined, schedule: Schedule, attempts: number): Promise<T | null> {
  return new Promise((resolve) => {
    const check = (remaining: number): void => {
      const found = find()
      if (found) resolve(found)
      else if (remaining <= 1) resolve(null)
      else schedule(() => check(remaining - 1))
    }
    check(attempts)
  })
}

export function fillSearchInput(input: SearchInput, text: string): void {
  input.value = text
  input.dispatchEvent(new Event('input', { bubbles: true }))
}

export async function forwardSearchTyping(
  event: SearchKeydown,
  root: SearchRoot,
  schedule: Schedule,
  attempts = SEARCH_POLL_ATTEMPTS,
): Promise<boolean> {
  const button = closestSearchButton(event.target)
  if (!button || !isPreloadSearchButton(button) || !isSearchTypingKey(event)) return false
  event.preventDefault()
  button.click()
  const input = await waitFor(() => root.querySelector(SEARCH_INPUT_SELECTOR) as SearchInput | null, schedule, attempts)
  if (!input) return false
  fillSearchInput(input, input.value + event.key)
  return true
}
