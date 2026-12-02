import { after, before, describe, it } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'
import {
  buildLegacyThemeConfig,
  collectRoutes,
  fileToRoute,
  readPageTitle,
  resolveSidebarTitles,
  resolveSourceFile,
  type LegacyNavigation,
  type LegacySidebarItem,
} from './legacy-navigation.ts'

let srcDir: string

before(() => {
  srcDir = fs.mkdtempSync(path.join(os.tmpdir(), 'modyo-docs-'))
  fs.mkdirSync(path.join(srcDir, 'es/platform/core'), { recursive: true })
  fs.mkdirSync(path.join(srcDir, 'es/dynamic'), { recursive: true })
  fs.writeFileSync(path.join(srcDir, 'es/platform/README.md'), '---\nsearch: true\n---\n\n# Bienvenido\n')
  fs.writeFileSync(path.join(srcDir, 'es/platform/core/api.md'), '# API de `Administración`\n')
  fs.writeFileSync(path.join(srcDir, 'es/dynamic/index.md'), '---\ntitle: "Dynamic Framework"\n---\n\n# Otro\n')
  fs.writeFileSync(path.join(srcDir, 'es/dynamic/notes.txt'), 'ignored')
  fs.mkdirSync(path.join(srcDir, 'en/platform'), { recursive: true })
  fs.writeFileSync(path.join(srcDir, 'en/platform/README.md'), '# Welcome\n')
})

after(() => {
  fs.rmSync(srcDir, { recursive: true, force: true })
})

describe('resolveSourceFile', () => {
  it('resolves a directory link to its README.md', () => {
    assert.equal(resolveSourceFile(srcDir, '/es/platform/'), path.join(srcDir, 'es/platform/README.md'))
  })

  it('resolves a directory link to its index.md', () => {
    assert.equal(resolveSourceFile(srcDir, '/es/dynamic/'), path.join(srcDir, 'es/dynamic/index.md'))
  })

  it('resolves a page link with or without the html extension', () => {
    const expected = path.join(srcDir, 'es/platform/core/api.md')
    assert.equal(resolveSourceFile(srcDir, '/es/platform/core/api'), expected)
    assert.equal(resolveSourceFile(srcDir, '/es/platform/core/api.html'), expected)
  })

  it('returns undefined when the file does not exist', () => {
    assert.equal(resolveSourceFile(srcDir, '/es/missing'), undefined)
    assert.equal(resolveSourceFile(srcDir, '/es/missing/'), undefined)
  })
})

describe('readPageTitle', () => {
  it('prefers the frontmatter title and removes quotes', () => {
    assert.equal(readPageTitle("---\ntitle: 'Modyo Docs'\n---\n# Heading\n"), 'Modyo Docs')
    assert.equal(readPageTitle('---\ntitle: Plain\n---\n# Heading\n'), 'Plain')
  })

  it('uses the first level one heading', () => {
    assert.equal(readPageTitle('---\nsearch: true\n---\n\nIntro\n\n# Main **title** #\n\n## Sub\n'), 'Main title')
  })

  it('cleans the frontmatter title like VuePress', () => {
    assert.equal(readPageTitle("---\ntitle: '**Bold** [link](/x)'\n---\n"), 'Bold link')
  })

  it('cleans the heading like VuePress', () => {
    assert.equal(readPageTitle('# Uso de `<div>` y <Badge text="x"/>\n'), 'Uso de <div> y')
    assert.equal(readPageTitle('# Inicio :rocket:\n'), 'Inicio :rocket:')
  })

  it('ignores headings inside fenced code blocks', () => {
    assert.equal(readPageTitle('```bash\n# comment\n```\n\n# Real\n'), 'Real')
    assert.equal(readPageTitle('~~~~\n# comment\n~~~~\n# Real\n'), 'Real')
  })

  it('returns undefined without a title', () => {
    assert.equal(readPageTitle('## Only second level\n'), undefined)
  })
})

describe('resolveSidebarTitles', () => {
  it('turns a string item into a tuple with the page title', () => {
    assert.deepEqual(resolveSidebarTitles('/es/platform/core/api', srcDir), ['/es/platform/core/api', 'API de Administración'])
  })

  it('keeps the string when the page has no title', () => {
    assert.equal(resolveSidebarTitles('/es/missing', srcDir), '/es/missing')
  })

  it('keeps tuples unchanged', () => {
    const tuple: LegacySidebarItem = ['/es/platform/', 'Inicio']
    assert.equal(resolveSidebarTitles(tuple, srcDir), tuple)
  })

  it('resolves the children of groups and keeps their options', () => {
    assert.deepEqual(
      resolveSidebarTitles({ title: 'Plataforma', path: '/es/platform/', collapsable: true, children: ['/es/platform/'] }, srcDir),
      { title: 'Plataforma', path: '/es/platform/', collapsable: true, children: [['/es/platform/', 'Bienvenido']] },
    )
    assert.deepEqual(resolveSidebarTitles({ title: 'Recursos' }, srcDir), { title: 'Recursos' })
  })
})

describe('fileToRoute', () => {
  it('converts markdown files to VuePress page paths', () => {
    assert.equal(fileToRoute(path.join('es', 'platform', 'README.md')), '/es/platform/')
    assert.equal(fileToRoute(path.join('es', 'dynamic', 'index.md')), '/es/dynamic/')
    assert.equal(fileToRoute('README.md'), '/')
    assert.equal(fileToRoute(path.join('es', 'platform', 'key-index.md')), '/es/platform/key-index.html')
  })
})

describe('collectRoutes', () => {
  it('lists the sorted page paths of every locale', () => {
    assert.deepEqual(collectRoutes(srcDir, ['/es/', '/en/', '/fr/']), [
      '/en/platform/',
      '/es/dynamic/',
      '/es/platform/',
      '/es/platform/core/api.html',
    ])
  })
})

describe('buildLegacyThemeConfig', () => {
  const navigation: LegacyNavigation = {
    locales: {
      '/es/': {
        selectText: 'Lenguaje',
        label: 'Español',
        nav: [{ text: 'Plataforma', link: '/es/platform/' }],
        sidebar: { '/es/platform/': ['/es/platform/core/api', ['/es/platform/', 'Inicio']] },
      },
      '/en/': {
        selectText: 'Languages',
        label: 'English',
        nav: [],
        sidebar: {},
      },
    },
  }

  it('returns the locales with lang and resolved titles plus the routes', () => {
    assert.deepEqual(buildLegacyThemeConfig(navigation, srcDir), {
      locales: {
        '/es/': {
          selectText: 'Lenguaje',
          label: 'Español',
          lang: 'es',
          nav: [{ text: 'Plataforma', link: '/es/platform/' }],
          sidebar: { '/es/platform/': [['/es/platform/core/api', 'API de Administración'], ['/es/platform/', 'Inicio']] },
        },
        '/en/': { selectText: 'Languages', label: 'English', lang: 'en', nav: [], sidebar: {} },
      },
      routes: ['/en/platform/', '/es/dynamic/', '/es/platform/', '/es/platform/core/api.html'],
    })
  })
})

describe('site navigation', () => {
  const docsDir = fileURLToPath(new URL('../..', import.meta.url))
  const navigation = createRequire(import.meta.url)('../navigation.cjs') as LegacyNavigation
  const config = buildLegacyThemeConfig(navigation, docsDir)

  function collect(items: LegacySidebarItem[]): LegacySidebarItem[] {
    return items.flatMap((item) => (typeof item === 'object' && !Array.isArray(item) ? collect(item.children ?? []) : [item]))
  }

  for (const base of Object.keys(navigation.locales)) {
    it(`resolves a title for every sidebar entry in ${base}`, () => {
      const unresolved = Object.values(config.locales[base].sidebar)
        .flatMap((items) => collect(items))
        .filter((item) => typeof item === 'string')
      assert.deepEqual(unresolved, [])
    })

    it(`keeps the labels of ${base}`, () => {
      assert.equal(config.locales[base].label, navigation.locales[base].label)
      assert.equal(config.locales[base].selectText, navigation.locales[base].selectText)
    })
  }

  it('lists a route for every sidebar link', () => {
    const links = Object.values(config.locales)
      .flatMap((locale) => Object.values(locale.sidebar))
      .flatMap((items) => collect(items))
      .map((item) => (Array.isArray(item) ? item[0] : item as string))
      .map((link) => (link.endsWith('/') ? link : link + '.html'))
    assert.deepEqual(links.filter((link) => !config.routes.includes(link)), [])
  })
})
