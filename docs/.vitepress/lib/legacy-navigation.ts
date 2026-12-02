import fs from 'node:fs'
import path from 'node:path'
import { deeplyParseHeaders } from './markdown.ts'

export interface LegacySidebarGroup {
  title: string
  path?: string
  collapsable?: boolean
  sidebarDepth?: number
  children?: LegacySidebarItem[]
}

export type LegacySidebarItem = string | [string, string] | LegacySidebarGroup

export interface LegacyNavItem {
  text: string
  link?: string
  ariaLabel?: string
  items?: LegacyNavItem[]
}

export interface LegacyLocale {
  selectText?: string
  ariaLabel?: string
  label: string
  nav: LegacyNavItem[]
  sidebar: Record<string, LegacySidebarItem[]>
}

export interface LegacyNavigation {
  locales: Record<string, LegacyLocale>
}

export interface LegacyLocaleTheme extends LegacyLocale {
  lang: string
}

export interface LegacyThemeConfig {
  locales: Record<string, LegacyLocaleTheme>
  routes: string[]
}

const INDEX_FILES = ['README.md', 'index.md']

const keepEmoji = (): undefined => undefined

export function resolveSourceFile(srcDir: string, link: string): string | undefined {
  const relative = link.replace(/^\//, '').replace(/\.html$/, '')
  const candidates = relative === '' || relative.endsWith('/')
    ? INDEX_FILES.map((name) => path.join(srcDir, relative, name))
    : [path.join(srcDir, `${relative}.md`)]
  return candidates.find((candidate) => fs.existsSync(candidate))
}

function unquote(value: string): string {
  const match = value.match(/^(['"])(.*)\1$/)
  return match ? match[2] : value
}

export function readPageTitle(source: string): string | undefined {
  const frontmatter = source.match(/^---\r?\n([\s\S]*?)\r?\n---/)
  const frontmatterTitle = frontmatter?.[1].match(/^title:[ \t]*(.+)$/m)
  if (frontmatterTitle) return deeplyParseHeaders(unquote(frontmatterTitle[1].trim()), keepEmoji)

  const body = (frontmatter ? source.slice(frontmatter[0].length) : source)
    .replace(/^(`{3,}|~{3,})[^\n]*\n[\s\S]*?^\1[ \t]*$/gm, '')
  const heading = body.match(/^#[ \t]+(.+?)[ \t#]*$/m)
  return heading ? deeplyParseHeaders(heading[1], keepEmoji) : undefined
}

export function resolveSidebarTitles(item: LegacySidebarItem, srcDir: string): LegacySidebarItem {
  if (typeof item === 'string') {
    const file = resolveSourceFile(srcDir, item)
    const title = file ? readPageTitle(fs.readFileSync(file, 'utf8')) : undefined
    return title === undefined ? item : [item, title]
  }

  if (Array.isArray(item)) return item

  return {
    ...item,
    ...(item.children ? { children: item.children.map((child) => resolveSidebarTitles(child, srcDir)) } : {}),
  }
}

export function fileToRoute(relativeFile: string): string {
  const route = '/' + relativeFile.split(path.sep).join('/')
  return /(^|\/)(README|index)\.md$/.test(route)
    ? route.replace(/(README|index)\.md$/, '')
    : route.replace(/\.md$/, '.html')
}

function listMarkdownFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return []
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) return listMarkdownFiles(full)
    return entry.name.endsWith('.md') ? [full] : []
  })
}

export function collectRoutes(srcDir: string, localePaths: string[]): string[] {
  const routes = localePaths.flatMap((localePath) =>
    listMarkdownFiles(path.join(srcDir, localePath))
      .map((file) => fileToRoute(path.relative(srcDir, file))))
  return [...new Set(routes)].sort()
}

export function buildLegacyThemeConfig(navigation: LegacyNavigation, srcDir: string): LegacyThemeConfig {
  const localePaths = Object.keys(navigation.locales)
  const locales = Object.fromEntries(localePaths.map((localePath) => {
    const locale = navigation.locales[localePath]
    return [localePath, {
      ...locale,
      lang: localePath.replace(/\//g, ''),
      sidebar: Object.fromEntries(
        Object.entries(locale.sidebar).map(([base, items]) => [
          base,
          items.map((item) => resolveSidebarTitles(item, srcDir)),
        ]),
      ),
    }]
  }))
  return { locales, routes: collectRoutes(srcDir, localePaths) }
}
