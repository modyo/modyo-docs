import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import {
  closestSearchButton,
  communityUrl,
  fillSearchInput,
  forwardSearchTyping,
  isPreloadSearchButton,
  isSearchTypingKey,
  PRELOAD_SEARCH_ICON_SELECTOR,
  resolveHeroText,
  resolveTagline,
  SEARCH_BUTTON_SELECTOR,
  SEARCH_INPUT_SELECTOR,
  SEARCH_POLL_ATTEMPTS,
  supportUrl,
  waitFor,
  type Schedule,
  type SearchKey,
} from './home.ts'

const sync: Schedule = (callback) => callback()

function key(overrides: Partial<SearchKey> = {}): SearchKey {
  return { key: 'a', ctrlKey: false, metaKey: false, altKey: false, isComposing: false, ...overrides }
}

function fakeInput() {
  const events: Event[] = []
  return {
    value: '',
    events,
    dispatchEvent(event: Event) {
      events.push(event)
      return true
    },
  }
}

function fakeButton(preload: boolean) {
  const calls: string[] = []
  return {
    calls,
    clicks: 0,
    click() {
      this.clicks += 1
    },
    querySelector(selector: string) {
      calls.push(selector)
      return preload ? {} : null
    },
  }
}

function keydown(button: unknown, overrides: Partial<SearchKey> = {}) {
  return {
    ...key(overrides),
    prevented: false,
    target: { closest: (selector: string) => (selector === SEARCH_BUTTON_SELECTOR ? button : null) },
    preventDefault() {
      this.prevented = true
    },
  }
}

describe('resolveHeroText', () => {
  it('prefers the frontmatter hero text', () => {
    assert.equal(resolveHeroText({ heroText: 'Hero', metaTitle: 'Meta' }, 'Site'), 'Hero')
  })

  it('uses the meta title when it is a string', () => {
    assert.equal(resolveHeroText({ metaTitle: 'Meta' }, 'Site'), 'Meta')
  })

  it('ignores a meta title that is not a string', () => {
    assert.equal(resolveHeroText({ metaTitle: 3 }, 'Site'), 'Site')
  })

  it('falls back to the site title', () => {
    assert.equal(resolveHeroText({}, 'Modyo Docs'), 'Modyo Docs')
  })

  it('falls back to the VuePress default when nothing is set', () => {
    assert.equal(resolveHeroText({}, ''), 'Hello')
    assert.equal(resolveHeroText({ metaTitle: '' }, 'Site'), 'Hello')
  })
})

describe('resolveTagline', () => {
  it('prefers the frontmatter tagline', () => {
    assert.equal(resolveTagline({ tagline: 'Tagline', description: 'Desc' }, 'Site'), 'Tagline')
  })

  it('uses the legacy meta description before the frontmatter description', () => {
    const frontmatter = { description: 'Desc', meta: [{ name: 'keywords', content: 'x' }, { name: 'description', content: 'Meta' }] }
    assert.equal(resolveTagline(frontmatter, 'Site'), 'Meta')
  })

  it('uses the frontmatter description when there is no meta description', () => {
    assert.equal(resolveTagline({ description: 'Desc', meta: [{ name: 'keywords' }] }, 'Site'), 'Desc')
  })

  it('ignores meta that is not a list', () => {
    assert.equal(resolveTagline({ meta: 'description' }, 'Site'), 'Site')
  })

  it('falls back to the site description', () => {
    assert.equal(resolveTagline({}, 'Bienvenido'), 'Bienvenido')
  })

  it('falls back to the VuePress default when nothing is set', () => {
    assert.equal(resolveTagline({}, ''), 'Welcome to your VuePress site')
  })
})

describe('supportUrl', () => {
  it('builds the support center url with the lowercase language', () => {
    assert.equal(supportUrl({ communityLang: 'ES' }), 'https://support.modyo.com/hc/es')
  })

  it('tolerates a missing language', () => {
    assert.equal(supportUrl({}), 'https://support.modyo.com/hc/')
  })
})

describe('communityUrl', () => {
  it('lowercases the community url', () => {
    assert.equal(communityUrl({ communityURL: 'https://ES.modyo.com/Comunidad' }), 'https://es.modyo.com/comunidad')
  })

  it('tolerates a missing url', () => {
    assert.equal(communityUrl({}), '')
  })
})

describe('isSearchTypingKey', () => {
  it('accepts printable characters', () => {
    assert.equal(isSearchTypingKey(key({ key: 'a' })), true)
    assert.equal(isSearchTypingKey(key({ key: 'Ñ' })), true)
    assert.equal(isSearchTypingKey(key({ key: '7' })), true)
  })

  it('rejects named keys, space and the search hotkey', () => {
    assert.equal(isSearchTypingKey(key({ key: 'Enter' })), false)
    assert.equal(isSearchTypingKey(key({ key: ' ' })), false)
    assert.equal(isSearchTypingKey(key({ key: '/' })), false)
  })

  it('rejects modified keys and composition', () => {
    assert.equal(isSearchTypingKey(key({ ctrlKey: true })), false)
    assert.equal(isSearchTypingKey(key({ metaKey: true })), false)
    assert.equal(isSearchTypingKey(key({ altKey: true })), false)
    assert.equal(isSearchTypingKey(key({ isComposing: true })), false)
  })
})

describe('isPreloadSearchButton', () => {
  it('detects the VitePress placeholder button by its icon', () => {
    const button = fakeButton(true)
    assert.equal(isPreloadSearchButton(button), true)
    assert.deepEqual(button.calls, [PRELOAD_SEARCH_ICON_SELECTOR])
  })

  it('rejects the DocSearch button', () => {
    assert.equal(isPreloadSearchButton(fakeButton(false)), false)
  })
})

describe('closestSearchButton', () => {
  it('finds the search button around the target', () => {
    const button = fakeButton(true)
    assert.equal(closestSearchButton(keydown(button).target), button)
  })

  it('returns null for targets without closest', () => {
    assert.equal(closestSearchButton(null), null)
    assert.equal(closestSearchButton({}), null)
  })
})

describe('waitFor', () => {
  it('resolves immediately when the element exists', async () => {
    assert.equal(await waitFor(() => 'found', sync, 3), 'found')
  })

  it('retries until the element appears', async () => {
    let calls = 0
    const result = await waitFor(() => (++calls === 3 ? 'found' : null), sync, 5)
    assert.equal(result, 'found')
    assert.equal(calls, 3)
  })

  it('gives up after the given attempts', async () => {
    let calls = 0
    const result = await waitFor(() => {
      calls += 1
      return undefined
    }, sync, 4)
    assert.equal(result, null)
    assert.equal(calls, 4)
  })
})

describe('fillSearchInput', () => {
  it('sets the value and notifies the input', () => {
    const input = fakeInput()
    fillSearchInput(input, 'm')
    assert.equal(input.value, 'm')
    assert.equal(input.events.length, 1)
    assert.equal(input.events[0].type, 'input')
    assert.equal(input.events[0].bubbles, true)
  })
})

describe('forwardSearchTyping', () => {
  it('opens the search and types the pressed key into it', async () => {
    const button = fakeButton(true)
    const input = fakeInput()
    const selectors: string[] = []
    const event = keydown(button, { key: 'm' })
    const root = {
      querySelector(selector: string) {
        selectors.push(selector)
        return selectors.length === 2 ? input : null
      },
    }
    assert.equal(await forwardSearchTyping(event, root, sync), true)
    assert.equal(event.prevented, true)
    assert.equal(button.clicks, 1)
    assert.equal(SEARCH_INPUT_SELECTOR, '.DocSearch-Modal .DocSearch-Input')
    assert.deepEqual(selectors, [SEARCH_INPUT_SELECTOR, SEARCH_INPUT_SELECTOR])
    assert.equal(input.value, 'm')
  })

  it('keeps the keys typed while the search was loading', async () => {
    const button = fakeButton(true)
    const input = fakeInput()
    let ready = false
    const root = { querySelector: () => (ready ? input : null) }
    const pending: Array<() => void> = []
    const deferred: Schedule = (callback) => {
      pending.push(callback)
    }
    const first = forwardSearchTyping(keydown(button, { key: 'm' }), root, deferred)
    const second = forwardSearchTyping(keydown(button, { key: 'o' }), root, deferred)
    ready = true
    pending.splice(0).forEach((callback) => callback())
    assert.deepEqual(await Promise.all([first, second]), [true, true])
    assert.equal(input.value, 'mo')
    assert.equal(button.clicks, 2)
  })

  it('appends to the text already in the search input', async () => {
    const button = fakeButton(true)
    const input = { ...fakeInput(), value: 'mod' }
    assert.equal(await forwardSearchTyping(keydown(button, { key: 'y' }), { querySelector: () => input }, sync), true)
    assert.equal(input.value, 'mody')
  })

  it('ignores keys outside the search button', async () => {
    const event = { ...keydown(null), target: { closest: () => null } }
    assert.equal(await forwardSearchTyping(event, { querySelector: () => null }, sync), false)
    assert.equal(event.prevented, false)
  })

  it('leaves typing to DocSearch once it is loaded', async () => {
    const button = fakeButton(false)
    const event = keydown(button)
    assert.equal(await forwardSearchTyping(event, { querySelector: () => null }, sync), false)
    assert.equal(event.prevented, false)
    assert.equal(button.clicks, 0)
  })

  it('ignores keys that are not typing', async () => {
    const button = fakeButton(true)
    const event = keydown(button, { key: 'Tab' })
    assert.equal(await forwardSearchTyping(event, { querySelector: () => null }, sync), false)
    assert.equal(event.prevented, false)
    assert.equal(button.clicks, 0)
  })

  it('stops when the search input never appears', async () => {
    const button = fakeButton(true)
    const event = keydown(button)
    let lookups = 0
    const root = {
      querySelector() {
        lookups += 1
        return null
      },
    }
    assert.equal(await forwardSearchTyping(event, root, sync, 2), false)
    assert.equal(button.clicks, 1)
    assert.equal(lookups, 2)
  })

  it('polls for the default number of attempts', async () => {
    const button = fakeButton(true)
    let lookups = 0
    const root = {
      querySelector() {
        lookups += 1
        return null
      },
    }
    await forwardSearchTyping(keydown(button), root, sync)
    assert.equal(lookups, SEARCH_POLL_ATTEMPTS)
  })
})
