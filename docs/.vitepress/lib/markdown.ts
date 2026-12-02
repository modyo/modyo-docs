import Prism from 'prismjs'
import loadLanguages from 'prismjs/components/index.js'
import type { MarkdownOptions, MarkdownRenderer } from 'vitepress'

type Token = ReturnType<MarkdownRenderer['parse']>[number]
type RenderRule = NonNullable<MarkdownRenderer['renderer']['rules']['fence']>
type CoreRule = Parameters<MarkdownRenderer['core']['ruler']['push']>[1]
type StateCore = Parameters<CoreRule>[0]
type InlineRule = Parameters<MarkdownRenderer['inline']['ruler']['after']>[2]
type BlockRule = Parameters<MarkdownRenderer['block']['ruler']['at']>[1]
type StateBlock = Parameters<BlockRule>[0]

export interface LegacyHeader {
  level: number
  title: string
  slug: string
}

interface LegacyEnv {
  relativePath?: string
  headers?: LegacyHeader[]
  links?: string[]
}

type EmojiResolver = (name: string) => string | undefined

const CONTROL_RE = /[\u0000-\u001f]/g
const SPECIAL_RE = /[\s~`!@#$%^&*()\-_+=[\]{}|\\;:"'“”‘’–—<>,.?/]+/g
const COMBINING_RE = /[\u0300-\u036f]/g

export function slugify(str: string): string {
  return str
    .normalize('NFKD')
    .replace(COMBINING_RE, '')
    .replace(CONTROL_RE, '')
    .replace(SPECIAL_RE, '-')
    .replace(/-{2,}/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/^(\d)/, '_$1')
    .toLowerCase()
}

const HTML_ESCAPES: Record<string, string> = {
  '"': '&quot;',
  '&': '&amp;',
  "'": '&#39;',
  '<': '&lt;',
  '>': '&gt;',
}

export function escapeHtml(str: string): string {
  return str.replace(/["&'<>]/g, (char) => HTML_ESCAPES[char])
}

function unescapeHtml(str: string): string {
  return str
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x3A;/g, ':')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
}

function removeMarkdownTokens(str: string): string {
  return str
    .replace(/(\[(.[^\]]+)\]\((.[^)]+)\))/g, '$2')
    .replace(/(`|\*{1,3}|_)(.*?[^\\])\1/g, '$2')
    .replace(/(\\)(\*|_|`|\!|<)/g, '$2')
}

export function parseHeaders(str: string, emoji: EmojiResolver): string {
  const withEmojis = unescapeHtml(str).replace(/:(.+?):/g, (placeholder, name) => emoji(name) ?? placeholder)
  return removeMarkdownTokens(withEmojis).trim()
}

export function deeplyParseHeaders(str: string, emoji: EmojiResolver): string {
  return parseHeaders(str.replace(/(^|[^><`\\])<.*>([^><`]|$)/g, '$1$2'), emoji)
}

export function createEmojiResolver(md: MarkdownRenderer): EmojiResolver {
  return (name) => {
    const children = md.parseInline(`:${name}:`, {})[0].children as Token[]
    const [token] = children
    return children.length === 1 && token.type === 'emoji' && token.markup === name ? token.content : undefined
  }
}

const LANGUAGE_ALIASES = new Map([
  ['vue', 'markup'],
  ['html', 'markup'],
  ['md', 'markdown'],
  ['rb', 'ruby'],
  ['ts', 'typescript'],
  ['py', 'python'],
  ['sh', 'bash'],
  ['yml', 'yaml'],
  ['styl', 'stylus'],
  ['kt', 'kotlin'],
  ['rs', 'rust'],
])

loadLanguages.silent = true
loadLanguages(['markup', 'css', 'javascript'])

function wrapHighlighted(code: string, lang: string): string {
  const html = lang === 'text' ? escapeHtml(code) : code
  return `<pre v-pre class="language-${lang}"><code>${html}</code></pre>`
}

function loadLanguage(language: string): void {
  try {
    loadLanguages([language])
  } catch {}
}

export function highlight(code: string, lang: string): string {
  if (!lang) return wrapHighlighted(code, 'text')
  const rawLang = lang.toLowerCase()
  const language = LANGUAGE_ALIASES.get(rawLang) ?? rawLang
  if (!Prism.languages[language]) loadLanguage(language)
  const grammar = Prism.languages[language]
  if (!grammar) return wrapHighlighted(code, 'text')
  return wrapHighlighted(Prism.highlight(code, grammar, language), rawLang)
}

const HIGHLIGHT_LINES_RE = /{([\d,-]+)}/
const PRE_OPEN_RE = /^<pre .*?><code>/

export function parseLineRanges(spec: string): number[][] {
  return spec.split(',').map((range) => range.split('-').map((line) => parseInt(line, 10)))
}

export function renderHighlightLines(code: string, ranges: number[][]): string {
  const lines = code
    .replace(PRE_OPEN_RE, '')
    .split('\n')
    .map((_, index) => {
      const lineNumber = index + 1
      const inRange = ranges.some(([start, end]) =>
        start && end ? lineNumber >= start && lineNumber <= end : lineNumber === start,
      )
      return inRange ? '<div class="highlighted">&nbsp;</div>' : '<br>'
    })
    .join('')
  return `<div class="highlight-lines">${lines}</div>`
}

export function wrapCodeBlock(info: string, html: string): string {
  const lang = info.trim().replace(/"/g, "'")
  return `<div class="language-${lang} extra-class">${html}</div>`
}

export function renderFence(content: string, info: string, unescape: (str: string) => string): string {
  const match = HIGHLIGHT_LINES_RE.exec(info)
  if (match) {
    const lang = info.replace(HIGHLIGHT_LINES_RE, '').trim()
    const code = highlight(content, lang)
    return wrapCodeBlock(lang, renderHighlightLines(code, parseLineRanges(match[1])) + code)
  }
  const langName = unescape(info).trim().split(/\s+/g)[0]
  return wrapCodeBlock(info, `${highlight(content, langName)}\n`)
}

export function legacyPermalink(slug: string, _options: unknown, state: StateCore, idx: number): void {
  const linkOpen = new state.Token('link_open', 'a', 1)
  linkOpen.attrs = [
    ['href', `#${slug}`],
    ['class', 'header-anchor'],
  ]
  const symbol = new state.Token('html_inline', '', 0)
  symbol.content = '#'
  symbol.meta = { isPermalinkSymbol: true }
  const space = new state.Token('text', '', 0)
  space.content = ' '
  state.tokens[idx + 1].children?.unshift(linkOpen, symbol, new state.Token('link_close', 'a', -1), space)
}

const EXTERNAL_LINK_RE = /^https?:/
const SOURCE_LINK_RE = /(\/|\.md|\.html)(#.*)?$/
const INDEX_LINK_RE = /(^|.*\/)(index|readme).md(#?.*)$/i
const PROTOCOL_RE = /^(?:[a-z][a-z\d+.-]*:|\/\/)/i

export function resolveSourceLink(href: string, relativePath?: string): string {
  let to = href
  if (!PROTOCOL_RE.test(to) && !to.startsWith('/')) {
    if (relativePath) {
      const url = new URL(to, `http://a.com/${relativePath}`)
      to = url.pathname + url.search + url.hash
    } else if (!to.startsWith('./')) {
      to = `./${to}`
    }
  }
  const indexMatch = to.match(INDEX_LINK_RE)
  if (indexMatch) return indexMatch[1] + indexMatch[3]
  return to.replace(/\.md$/, '.html').replace(/\.md(#.*)$/, '.html$1')
}

function pushLink(env: LegacyEnv, link: string): void {
  if (link.startsWith('#') || PROTOCOL_RE.test(link)) return
  env.links ??= []
  env.links.push(link)
}

function useLegacyLinks(md: MarkdownRenderer): void {
  let hasOpenExternalLink = false

  md.renderer.rules.link_open = (tokens, idx, options, env: LegacyEnv, self) => {
    const token = tokens[idx]
    const href = token.attrGet('href') as string
    if (EXTERNAL_LINK_RE.test(href)) {
      token.attrSet('target', '_blank')
      token.attrSet('rel', 'noopener noreferrer')
      hasOpenExternalLink = true
    } else if (SOURCE_LINK_RE.test(href)) {
      const to = resolveSourceLink(href, env.relativePath)
      pushLink(env, to)
      token.attrSet('href', decodeURI(to))
    } else {
      pushLink(env, href)
    }
    return self.renderToken(tokens, idx, options)
  }

  md.renderer.rules.link_close = (tokens, idx, options, _env, self) => {
    const html = self.renderToken(tokens, idx, options)
    if (!hasOpenExternalLink) return html
    hasOpenExternalLink = false
    return `<OutboundLink/>${html}`
  }
}

export const CONTAINER_TITLES: Record<string, Record<string, string>> = {
  tip: { '/': 'TIP' },
  warning: { '/': 'WARNING' },
  danger: { '/': 'WARNING' },
  info: { '/es/': 'INFORMACIÓN', '/en/': 'INFO', '/': 'INFO' },
}

export function resolveContainerTitle(
  type: string,
  info: string,
  titles: Record<string, string>,
  relativePath = '',
): string {
  const title = info.trim().slice(type.length).trim()
  if (title) return title
  const path = relativePath.startsWith('/') ? relativePath : `/${relativePath}`
  const locale = Object.keys(titles).find((key) => key !== '/' && path.startsWith(key))
  return titles[locale ?? '/'] ?? ''
}

function useLegacyContainers(md: MarkdownRenderer): void {
  for (const [type, titles] of Object.entries(CONTAINER_TITLES)) {
    md.renderer.rules[`container_${type}_open`] = (tokens, idx, _options, env: LegacyEnv) => {
      const title = resolveContainerTitle(type, tokens[idx].info, titles, env.relativePath)
      return `<div class="custom-block ${type}">${title ? `<p class="custom-block-title">${title}</p>` : ''}\n`
    }
    md.renderer.rules[`container_${type}_close`] = () => '</div>\n'
  }
  md.renderer.rules['container_v-pre_open'] = () => '<div v-pre>'
  md.renderer.rules['container_v-pre_close'] = () => '</div>'
}

const TOC_MARKER_RE = /^\[\[toc\]\]/im
const TOC_LEVELS = [2, 3]

const tocRule: InlineRule = (state, silent) => {
  if (state.src.charCodeAt(state.pos) !== 0x5b) return false
  if (silent) return false
  if (!TOC_MARKER_RE.test(state.src.slice(state.pos))) return false
  state.push('legacy_toc', '', 0)
  const newline = state.src.indexOf('\n', state.pos)
  state.pos = newline !== -1 ? newline : state.pos + state.posMax + 1
  return true
}

export function renderTocList(tokens: Token[], emoji: EmojiResolver, pos = 0): [number, string] {
  const headings: string[] = []
  let buffer = ''
  let currentLevel = 0
  let i = pos
  while (i < tokens.length) {
    const token = tokens[i]
    const level = parseInt(token.tag.slice(1, 2), 10)
    if (token.type !== 'heading_close' || !TOC_LEVELS.includes(level) || tokens[i - 1].type !== 'inline') {
      i++
      continue
    }
    if (currentLevel && level > currentLevel) {
      const [next, html] = renderTocList(tokens, emoji, i)
      buffer += html
      i = next
      continue
    }
    if (currentLevel && level < currentLevel) {
      headings.push(`${buffer}</li>`)
      return [i, `<ul>${headings.join('')}</ul>`]
    }
    if (currentLevel) headings.push(`${buffer}</li>`)
    currentLevel = level
    const content = tokens[i - 1].content
    buffer = `<li><a href="#${slugify(content)}">${parseHeaders(content, emoji)}</a>`
    i++
  }
  headings.push(buffer === '' ? '' : `${buffer}</li>`)
  return [i, `<ul>${headings.join('')}</ul>`]
}

function useLegacyToc(md: MarkdownRenderer, emoji: EmojiResolver): void {
  md.block.ruler.disable('toc')
  md.inline.ruler.after('emphasis', 'legacy_toc', tocRule)
  md.core.ruler.push('legacy_toc', (state) => {
    state.tokens.forEach((token, idx) => {
      const previous = state.tokens[idx - 1]
      const inParagraph = previous?.type === 'paragraph_open' && !previous.hidden
      token.children
        ?.filter((child) => child.type === 'legacy_toc')
        .forEach((child) => {
          child.content = renderTocList(state.tokens, emoji)[1]
          child.meta = { inParagraph }
        })
    })
  })
  md.renderer.rules.legacy_toc = (tokens, idx) => {
    const { content, meta } = tokens[idx]
    const html = `<div class="table-of-contents">${content}</div>`
    return meta.inParagraph ? `</p>${html}<p>` : html
  }
}

export function splitTableRow(str: string): string[] {
  const result: string[] = []
  const max = str.length
  let pos = 0
  let escapes = 0
  let lastPos = 0
  let backTicked = false
  let lastBackTick = 0
  let ch = str.charCodeAt(pos)
  while (pos < max) {
    if (ch === 0x60) {
      if (backTicked) {
        backTicked = false
        lastBackTick = pos
      } else if (escapes % 2 === 0) {
        backTicked = true
        lastBackTick = pos
      }
    } else if (ch === 0x7c && escapes % 2 === 0 && !backTicked) {
      result.push(str.substring(lastPos, pos))
      lastPos = pos + 1
    }
    escapes = ch === 0x5c ? escapes + 1 : 0
    pos++
    if (pos === max && backTicked) {
      backTicked = false
      pos = lastBackTick + 1
    }
    ch = str.charCodeAt(pos)
  }
  result.push(str.substring(lastPos))
  return result
}

function getLine(state: StateBlock, line: number): string {
  const pos = state.bMarks[line] + state.blkIndent
  return state.src.slice(pos, state.eMarks[line])
}

export function parseTableAligns(lineText: string): string[] | null {
  const columns = lineText.split('|')
  const aligns: string[] = []
  for (const [i, column] of columns.entries()) {
    const t = column.trim()
    if (!t && (i === 0 || i === columns.length - 1)) continue
    if (!/^:?-+:?$/.test(t)) return null
    if (t.endsWith(':')) aligns.push(t.startsWith(':') ? 'center' : 'right')
    else aligns.push(t.startsWith(':') ? 'left' : '')
  }
  return aligns
}

function pushCell(state: StateBlock, tag: string, align: string | undefined, content: string, map?: [number, number]): void {
  const open = state.push(`${tag}_open`, tag, 1)
  if (map) open.map = map
  if (align) open.attrs = [['style', `text-align:${align}`]]
  const inline = state.push('inline', '', 0)
  inline.content = content.trim()
  if (map) inline.map = map
  inline.children = []
  state.push(`${tag}_close`, tag, -1)
}

export const legacyTable: BlockRule = (state, startLine, endLine, silent) => {
  if (startLine + 2 > endLine) return false
  const alignLine = startLine + 1
  if (state.sCount[alignLine] < state.blkIndent) return false
  if (state.sCount[alignLine] - state.blkIndent >= 4) return false
  const alignText = state.src.slice(state.bMarks[alignLine] + state.tShift[alignLine], state.eMarks[alignLine])
  if (!/^[-:|][-:| \t]*$/.test(alignText)) return false
  const aligns = parseTableAligns(getLine(state, alignLine))
  if (!aligns) return false
  const headerText = getLine(state, startLine).trim()
  if (!headerText.includes('|')) return false
  if (state.sCount[startLine] - state.blkIndent >= 4) return false
  const headers = splitTableRow(headerText.replace(/^\||\|$/g, ''))
  const columnCount = headers.length
  if (columnCount > aligns.length) return false
  if (silent) return true

  const tableLines: [number, number] = [startLine, 0]
  state.push('table_open', 'table', 1).map = tableLines
  state.push('thead_open', 'thead', 1).map = [startLine, startLine + 1]
  state.push('tr_open', 'tr', 1).map = [startLine, startLine + 1]
  headers.forEach((column, i) => pushCell(state, 'th', aligns[i], column, [startLine, startLine + 1]))
  state.push('tr_close', 'tr', -1)
  state.push('thead_close', 'thead', -1)
  const tbodyLines: [number, number] = [startLine + 2, 0]
  state.push('tbody_open', 'tbody', 1).map = tbodyLines

  let nextLine = startLine + 2
  for (; nextLine < endLine; nextLine++) {
    if (state.sCount[nextLine] < state.blkIndent) break
    const lineText = getLine(state, nextLine).trim()
    if (!lineText.includes('|')) break
    if (state.sCount[nextLine] - state.blkIndent >= 4) break
    const columns = splitTableRow(lineText.replace(/^\||\|$/g, ''))
    state.push('tr_open', 'tr', 1)
    for (let i = 0; i < columnCount; i++) pushCell(state, 'td', aligns[i], columns[i] ?? '')
    state.push('tr_close', 'tr', -1)
  }
  state.push('tbody_close', 'tbody', -1)
  state.push('table_close', 'table', -1)
  tableLines[1] = nextLine
  tbodyLines[1] = nextLine
  state.line = nextLine
  return true
}

function resetHtmlBlockTerminators(md: MarkdownRenderer): void {
  const rules = (md.block.ruler as unknown as { __rules__: { name: string; fn: BlockRule }[] }).__rules__
  const htmlBlock = rules.find((rule) => rule.name === 'html_block') as { fn: BlockRule }
  md.block.ruler.at('html_block', htmlBlock.fn)
}

function collapseInlineCode(state: StateCore): void {
  state.tokens.forEach((token) =>
    token.children
      ?.filter((child) => child.type === 'code_inline')
      .forEach((child) => {
        child.content = child.content.replace(/[ \n]+/g, ' ').trim()
      }),
  )
}

export function extractHeaders(tokens: Token[], emoji: EmojiResolver): LegacyHeader[] {
  return tokens.flatMap((token, idx) => {
    if (token.type !== 'heading_open' || !['h2', 'h3'].includes(token.tag)) return []
    const content = tokens[idx + 1].content
    return [
      {
        level: parseInt(token.tag.slice(1), 10),
        title: deeplyParseHeaders(content, emoji),
        slug: token.attrGet('id') ?? slugify(content),
      },
    ]
  })
}

export function configureLegacyMarkdown(md: MarkdownRenderer): void {
  const emoji = createEmojiResolver(md)
  const codeBlock = md.renderer.rules.code_block as RenderRule
  md.renderer.rules.fence = (tokens, idx) => renderFence(tokens[idx].content, tokens[idx].info, md.utils.unescapeAll)
  md.renderer.rules.code_block = (tokens, idx, options, env, self) =>
    wrapCodeBlock(tokens[idx].info, codeBlock(tokens, idx, options, env, self))
  md.renderer.rules.table_open = (tokens, idx, options, _env, self) => self.renderToken(tokens, idx, options)
  md.block.ruler.at('table', legacyTable, { alt: ['paragraph', 'reference'] })
  resetHtmlBlockTerminators(md)
  md.core.ruler.after('inline', 'legacy_code_inline', collapseInlineCode)
  useLegacyLinks(md)
  useLegacyContainers(md)
  useLegacyToc(md, emoji)
  md.core.ruler.push('legacy_headers', (state) => {
    const env: LegacyEnv = state.env
    env.headers = extractHeaders(state.tokens, emoji)
  })
}

export const legacyMarkdown: MarkdownOptions = {
  linkify: false,
  gfmAlerts: false,
  attrs: { disable: true },
  highlight,
  anchor: {
    slugify,
    permalink: legacyPermalink,
    tabIndex: false,
    uniqueSlugStartIndex: 2,
  },
  config: configureLegacyMarkdown,
}
