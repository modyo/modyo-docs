import { before, describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { fileURLToPath } from 'node:url'
import { createMarkdownRenderer, type MarkdownRenderer } from 'vitepress'
import {
  CONTAINER_TITLES,
  configureLegacyMarkdown,
  createEmojiResolver,
  deeplyParseHeaders,
  escapeHtml,
  extractHeaders,
  highlight,
  legacyMarkdown,
  legacyPermalink,
  parseHeaders,
  parseLineRanges,
  parseTableAligns,
  renderFence,
  renderHighlightLines,
  renderTocList,
  resolveContainerTitle,
  resolveSourceLink,
  slugify,
  splitTableRow,
  wrapCodeBlock,
} from './markdown.ts'

const srcDir = fileURLToPath(new URL('../..', import.meta.url))
const noEmoji = () => undefined

let md: MarkdownRenderer

function render(src: string, relativePath = 'es/platform/index.md') {
  const env: { relativePath: string; headers?: unknown; links?: string[] } = { relativePath }
  const html = md.render(src, env)
  return { html, env }
}

before(async () => {
  md = await createMarkdownRenderer(srcDir, legacyMarkdown, '/')
})

describe('legacyMarkdown', () => {
  it('exposes the VuePress compatible markdown-it options', () => {
    assert.equal(legacyMarkdown.linkify, false)
    assert.equal(legacyMarkdown.gfmAlerts, false)
    assert.deepEqual(legacyMarkdown.attrs, { disable: true })
    assert.equal(legacyMarkdown.highlight, highlight)
    assert.equal(legacyMarkdown.config, configureLegacyMarkdown)
    assert.deepEqual(legacyMarkdown.anchor, {
      slugify,
      permalink: legacyPermalink,
      tabIndex: false,
      uniqueSlugStartIndex: 2,
    })
  })

  it('does not autolink bare URLs, attrs or GitHub alerts', () => {
    const { html } = render('Visita https://modyo.com {.clase}\n\n> [!NOTE]\n> Nota\n')
    assert.equal(
      html,
      '<p>Visita https://modyo.com {.clase}</p>\n<blockquote>\n<p>[!NOTE]\nNota</p>\n</blockquote>\n',
    )
  })
})

describe('slugify', () => {
  it('removes accents and special characters like VuePress', () => {
    assert.equal(slugify('¿Qué es la Configuración?'), '¿que-es-la-configuracion')
    assert.equal(slugify('Diseño — Paso – Final'), 'diseno-paso-final')
    assert.equal(slugify('  --Hola\u0007 (mundo)--  '), 'hola-mundo')
  })

  it('prefixes slugs that start with a number', () => {
    assert.equal(slugify('10 pasos'), '_10-pasos')
  })
})

describe('escapeHtml', () => {
  it('escapes the same characters as escape-html', () => {
    assert.equal(escapeHtml(`<a href="x">'&'</a>`), '&lt;a href=&quot;x&quot;&gt;&#39;&amp;&#39;&lt;/a&gt;')
  })
})

describe('parseHeaders', () => {
  const emoji = (name: string) => (name === 'rocket' ? '🚀' : undefined)

  it('unescapes html, resolves emojis and removes markdown tokens', () => {
    assert.equal(
      parseHeaders(' &quot;Uso&quot; de [enlace](/x) `code` **negrita** _it_ \\* :rocket: :nope: &#39;&#x3A;&lt;&gt; ', emoji),
      `"Uso" de enlace code negrita it * 🚀 :nope: ':<>`,
    )
  })

  it('removes html that is not wrapped in code', () => {
    assert.equal(deeplyParseHeaders('Título <Badge text="beta"/> final', noEmoji), 'Título  final')
    assert.equal(deeplyParseHeaders('Uso de `<div>`', noEmoji), 'Uso de <div>')
  })
})

describe('createEmojiResolver', () => {
  it('resolves emoji names with the renderer emoji plugin', () => {
    const emoji = createEmojiResolver(md)
    assert.equal(emoji('rocket'), '🚀')
    assert.equal(emoji('not_an_emoji'), undefined)
    assert.equal(emoji(')'), undefined)
    assert.equal(emoji('-)'), undefined)
  })
})

describe('highlight', () => {
  it('escapes code without language as text', () => {
    assert.equal(highlight('<b>&</b>', ''), '<pre v-pre class="language-text"><code>&lt;b&gt;&amp;&lt;/b&gt;</code></pre>')
  })

  it('escapes code of unknown languages as text', () => {
    assert.equal(highlight('<b>', 'Foo'), '<pre v-pre class="language-text"><code>&lt;b&gt;</code></pre>')
  })

  it('highlights with Prism keeping the lowercased language in the class', () => {
    assert.equal(
      highlight('const a = 1', 'JS'),
      '<pre v-pre class="language-js"><code><span class="token keyword">const</span> a <span class="token operator">=</span> <span class="token number">1</span></code></pre>',
    )
  })

  it('resolves extension aliases and loads languages on demand', () => {
    assert.equal(
      highlight('puts 1', 'rb'),
      '<pre v-pre class="language-rb"><code>puts <span class="token number">1</span></code></pre>',
    )
    assert.match(highlight('{% if a %}', 'liquid'), /^<pre v-pre class="language-liquid"><code><span class="token liquid language-liquid">/)
  })

  it('falls back to text when Prism lists a language without a component file', () => {
    assert.equal(highlight('<b>', 'meta'), '<pre v-pre class="language-text"><code>&lt;b&gt;</code></pre>')
    assert.equal(highlight('<b>', 'Meta'), '<pre v-pre class="language-text"><code>&lt;b&gt;</code></pre>')
  })
})

describe('code blocks', () => {
  it('parses highlighted line ranges', () => {
    assert.deepEqual(parseLineRanges('1,3-5'), [[1], [3, 5]])
  })

  it('renders the highlighted lines overlay', () => {
    assert.equal(
      renderHighlightLines('<pre v-pre class="language-js"><code>a\nb\nc\n</code></pre>', [[1], [3, 4]]),
      '<div class="highlight-lines"><div class="highlighted">&nbsp;</div><br><div class="highlighted">&nbsp;</div><div class="highlighted">&nbsp;</div></div>',
    )
  })

  it('wraps code blocks with the language class', () => {
    assert.equal(wrapCodeBlock(' a"b ', '<pre></pre>'), `<div class="language-a'b extra-class"><pre></pre></div>`)
  })

  it('renders fences like VuePress', () => {
    assert.equal(
      renderFence('a\n', 'shell script', (str) => str),
      '<div class="language-shell script extra-class"><pre v-pre class="language-shell"><code>a\n</code></pre>\n</div>',
    )
    assert.equal(
      renderFence('a\nb\n', 'text{2}', (str) => str),
      '<div class="language-text extra-class"><div class="highlight-lines"><br><div class="highlighted">&nbsp;</div><br></div><pre v-pre class="language-text"><code>a\nb\n</code></pre></div>',
    )
  })

  it('replaces the fence and code_block rules of the renderer', () => {
    assert.equal(
      render('```\n{{ a }}\n```\n').html,
      '<div class="language- extra-class"><pre v-pre class="language-text"><code>{{ a }}\n</code></pre>\n</div>',
    )
    assert.equal(
      render('```sh{1}\necho\n```\n').html,
      '<div class="language-sh extra-class"><div class="highlight-lines"><div class="highlighted">&nbsp;</div><br></div><pre v-pre class="language-sh"><code><span class="token builtin class-name">echo</span>\n</code></pre></div>',
    )
    assert.equal(render('    a < b\n').html, '<div class="language- extra-class"><pre><code>a &lt; b\n</code></pre>\n</div>')
  })
})

describe('headers', () => {
  it('renders the anchor before the text with VuePress slugs', () => {
    assert.equal(
      render('# Título\n\n## Configuración `avanzada`\n\n## Configuración avanzada\n').html,
      '<h1 id="titulo"><a href="#titulo" class="header-anchor">#</a> Título</h1>\n' +
        '<h2 id="configuracion-avanzada"><a href="#configuracion-avanzada" class="header-anchor">#</a> Configuración <code>avanzada</code></h2>\n' +
        '<h2 id="configuracion-avanzada-2"><a href="#configuracion-avanzada-2" class="header-anchor">#</a> Configuración avanzada</h2>\n',
    )
  })

  it('collects h2 and h3 headers, including nested ones, in pageData format', () => {
    const { env } = render('# T\n\n## Uno :rocket:\n\n### Dos `x`\n\n#### Tres\n\n::: tip\n## Cuatro\n:::\n\n## Uno\n')
    assert.deepEqual(env.headers, [
      { level: 2, title: 'Uno 🚀', slug: 'uno' },
      { level: 3, title: 'Dos x', slug: 'dos-x' },
      { level: 2, title: 'Cuatro', slug: 'cuatro' },
      { level: 2, title: 'Uno', slug: 'uno-2' },
    ])
  })

  it('falls back to the slugified title when the heading has no id', () => {
    const tokens = [
      { type: 'heading_open', tag: 'h2', attrGet: () => null },
      { type: 'inline', content: 'Sin ancla' },
    ] as unknown as Parameters<typeof extractHeaders>[0]
    assert.deepEqual(extractHeaders(tokens, noEmoji), [{ level: 2, title: 'Sin ancla', slug: 'sin-ancla' }])
  })
})

describe('links', () => {
  it('opens external links in a new tab with the OutboundLink component', () => {
    const { html, env } = render('[Modyo](https://www.modyo.com "Sitio") y [otro](http://a.com)')
    assert.equal(
      html,
      '<p><a href="https://www.modyo.com" title="Sitio" target="_blank" rel="noopener noreferrer">Modyo<OutboundLink/></a> y <a href="http://a.com" target="_blank" rel="noopener noreferrer">otro<OutboundLink/></a></p>\n',
    )
    assert.equal(env.links, undefined)
  })

  it('resolves source links like the VuePress router links', () => {
    const { html, env } = render(
      '[a](./realms.md) [b](../core/README.md#versionado) [c](/es/x.md#y) [d](sites.html) [e](../tools/) [f](./configuración.md)',
      'es/platform/channels/pages.md',
    )
    assert.equal(
      html,
      '<p><a href="/es/platform/channels/realms.html">a</a> <a href="/es/platform/core/#versionado">b</a> <a href="/es/x.html#y">c</a> <a href="/es/platform/channels/sites.html">d</a> <a href="/es/platform/tools/">e</a> <a href="/es/platform/channels/configuración.html">f</a></p>\n',
    )
    assert.deepEqual(env.links, [
      '/es/platform/channels/realms.html',
      '/es/platform/core/#versionado',
      '/es/x.html#y',
      '/es/platform/channels/sites.html',
      '/es/platform/tools/',
      '/es/platform/channels/configuraci%C3%B3n.html',
    ])
  })

  it('keeps other links untouched and tracks internal ones for the dead link check', () => {
    const { html, env } = render('[a](/es/connect) [b](#seccion) [c](mailto:a@b.com) [d](//cdn.com/x) [e](foo.pdf)')
    assert.equal(
      html,
      '<p><a href="/es/connect">a</a> <a href="#seccion">b</a> <a href="mailto:a@b.com">c</a> <a href="//cdn.com/x">d</a> <a href="foo.pdf">e</a></p>\n',
    )
    assert.deepEqual(env.links, ['/es/connect', 'foo.pdf'])
  })

  it('resolves source links without a page path', () => {
    assert.equal(resolveSourceLink('a.md'), './a.html')
    assert.equal(resolveSourceLink('./b/index.md#c'), './b/#c')
    assert.equal(resolveSourceLink('/d/'), '/d/')
    assert.equal(resolveSourceLink('e.md?x=1', 'es/f.md'), '/es/e.md?x=1')
  })

  it('keeps absolute and protocol-relative source links as written', () => {
    assert.equal(resolveSourceLink('ftp://host/dir/', 'es/a.md'), 'ftp://host/dir/')
    assert.equal(resolveSourceLink('HTTPS://x.com/', 'es/a.md'), 'HTTPS://x.com/')
    assert.equal(resolveSourceLink('svn+ssh://host/dir/', 'es/a.md'), 'svn+ssh://host/dir/')
    assert.equal(resolveSourceLink('//cdn.com/dir/', 'es/a.md'), '//cdn.com/dir/')
    assert.equal(resolveSourceLink('ftp://host/dir/'), 'ftp://host/dir/')
  })

  it('does not register absolute source links as internal links', () => {
    const { html, env } = render('[a](ftp://host/dir/) [b](HTTPS://x.com/) [c](//cdn.com/dir/) [d](otra.md)')
    assert.equal(
      html,
      '<p><a href="ftp://host/dir/">a</a> <a href="HTTPS://x.com/">b</a> <a href="//cdn.com/dir/">c</a> <a href="/es/platform/otra.html">d</a></p>\n',
    )
    assert.deepEqual(env.links, ['/es/platform/otra.html'])
  })
})

describe('containers', () => {
  it('renders VuePress custom blocks with localized default titles', () => {
    const src = '::: tip\nA\n:::\n\n:::warning\nB\n:::\n\n::: danger\nC\n:::\n\n::: info\nD\n:::\n'
    assert.equal(
      render(src).html,
      '<div class="custom-block tip"><p class="custom-block-title">TIP</p>\n<p>A</p>\n</div>\n' +
        '<div class="custom-block warning"><p class="custom-block-title">WARNING</p>\n<p>B</p>\n</div>\n' +
        '<div class="custom-block danger"><p class="custom-block-title">WARNING</p>\n<p>C</p>\n</div>\n' +
        '<div class="custom-block info"><p class="custom-block-title">INFORMACIÓN</p>\n<p>D</p>\n</div>\n',
    )
    assert.match(render('::: info\nD\n:::\n', 'en/a.md').html, /<p class="custom-block-title">INFO<\/p>/)
  })

  it('keeps custom titles as written', () => {
    assert.equal(
      render(':::tip Fecha *beta*\nA\n:::\n').html,
      '<div class="custom-block tip"><p class="custom-block-title">Fecha *beta*</p>\n<p>A</p>\n</div>\n',
    )
  })

  it('wraps v-pre containers like VuePress', () => {
    assert.equal(render('::: v-pre\n`{{ a }}`\n:::\n').html, '<div v-pre><p><code>{{ a }}</code></p>\n</div>')
  })

  it('resolves default titles by locale prefix', () => {
    assert.equal(resolveContainerTitle('info', 'info', CONTAINER_TITLES.info, '/es/a.md'), 'INFORMACIÓN')
    assert.equal(resolveContainerTitle('info', ' info ', CONTAINER_TITLES.info), 'INFO')
    assert.equal(resolveContainerTitle('note', 'note', {}), '')
  })

  it('omits the title paragraph when there is no title', () => {
    delete CONTAINER_TITLES.tip['/']
    const { html } = render('::: tip\nA\n:::\n')
    CONTAINER_TITLES.tip['/'] = 'TIP'
    assert.equal(html, '<div class="custom-block tip">\n<p>A</p>\n</div>\n')
  })
})

describe('tables', () => {
  it('renders tables like markdown-it 8', () => {
    assert.equal(
      render('| A | B | C |\n|:--|:-:|--:|\n| `x \\| y` | `a | b` | c |\n| d |\n').html,
      '<table>\n<thead>\n<tr>\n<th style="text-align:left">A</th>\n<th style="text-align:center">B</th>\n<th style="text-align:right">C</th>\n</tr>\n</thead>\n' +
        '<tbody>\n<tr>\n<td style="text-align:left"><code>x \\| y</code></td>\n<td style="text-align:center"><code>a | b</code></td>\n<td style="text-align:right">c</td>\n</tr>\n' +
        '<tr>\n<td style="text-align:left">d</td>\n<td style="text-align:center"></td>\n<td style="text-align:right"></td>\n</tr>\n</tbody>\n</table>\n',
    )
  })

  it('interrupts paragraphs and stops at the first line without pipes', () => {
    assert.equal(
      render('Texto\n| A |\n|---|\n| 1 |\nfin\n').html,
      '<p>Texto</p>\n<table>\n<thead>\n<tr>\n<th>A</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>1</td>\n</tr>\n</tbody>\n</table>\n<p>fin</p>\n',
    )
  })

  it('stops at indented or dedented rows', () => {
    assert.equal(
      render('| A |\n|---|\n      | 1 |\n').html,
      '<table>\n<thead>\n<tr>\n<th>A</th>\n</tr>\n</thead>\n<tbody></tbody>\n</table>\n<div class="language- extra-class"><pre><code>  | 1 |\n</code></pre>\n</div>',
    )
    assert.match(render('- | A |\n  |---|\n| 1 |\n').html, /<\/table>\n<\/li>\n<\/ul>\n<p>\| 1 \|<\/p>/)
  })

  it('rejects text that is not a table', () => {
    const notTables = [
      '| A |\n',
      '| A |\n| B |\n',
      '| A |\n|-x-|\n',
      '| A |\n\n',
      'A\n|---|\n',
      '| A | B |\n|---|\n',
      '| A |\n|---||---|\n',
      '| A |\n        |---|\n',
      '    | A |\n|---|\n',
    ]
    for (const src of notTables) assert.doesNotMatch(render(src).html, /<table>/, src)
    assert.doesNotMatch(render('- A\n\n|---|\n').html, /<table>/)
  })

  it('splits rows ignoring escaped pipes and pipes inside backticks', () => {
    assert.deepEqual(splitTableRow('a \\| b | `c | d` | \\`e | f'), ['a \\| b ', ' `c | d` ', ' \\`e ', ' f'])
    assert.deepEqual(splitTableRow('`a | b'), ['`a ', ' b'])
    assert.deepEqual(splitTableRow('`a\\` | b'), ['`a\\` ', ' b'])
  })

  it('parses column alignments', () => {
    assert.deepEqual(parseTableAligns('|:--|--:|:-:|---|'), ['left', 'right', 'center', ''])
    assert.equal(parseTableAligns('|--||--|'), null)
  })
})

describe('html blocks and inline code', () => {
  it('does not let html blocks interrupt paragraphs', () => {
    assert.equal(render('Texto:\n<table><tr><td>a</td></tr></table>\n').html, '<p>Texto:\n<table><tr><td>a</td></tr></table></p>\n')
  })

  it('collapses whitespace inside inline code', () => {
    assert.equal(render('`a   b ` y `\nc\n`').html, '<p><code>a b</code> y <code>c</code></p>\n')
  })
})

describe('table of contents', () => {
  const doc = '# T\n\n[[toc]]\n\n## Uno\n\n### Uno A\n\n### Uno B\n\n## Dos `x`\n\n#### Ignorado\n\n## Tres :rocket:\n'

  it('renders [[toc]] like markdown-it-table-of-contents keeping paragraphs balanced', () => {
    assert.equal(
      render(doc).html.split('\n')[1],
      '<p></p><div class="table-of-contents"><ul><li><a href="#uno">Uno</a><ul><li><a href="#uno-a">Uno A</a></li><li><a href="#uno-b">Uno B</a></li></ul></li><li><a href="#dos-x">Dos x</a></li><li><a href="#tres-rocket">Tres 🚀</a></li></ul></div><p></p>',
    )
  })

  it('does not close paragraphs that are hidden in tight lists', () => {
    assert.match(render('- [[toc]]\n\n## A\n').html, /<li><div class="table-of-contents"><ul><li><a href="#a">A<\/a><\/li><\/ul><\/div><\/li>/)
  })

  it('skips the rest of the line after the marker and ignores other brackets', () => {
    assert.equal(render('[[toc]] resto\nsigue [x] [[[toc]]](https://a.com)\n').html.includes('resto'), false)
    assert.match(render('[x] y\n').html, /<p>\[x\] y<\/p>/)
  })

  it('closes nested levels when a higher heading follows', () => {
    const tokens = md.parse('### A\n\n## B\n', {})
    assert.deepEqual(renderTocList(tokens, noEmoji), [5, '<ul><li><a href="#a">A</a></li></ul>'])
    assert.deepEqual(renderTocList([], noEmoji), [0, '<ul></ul>'])
  })
})
