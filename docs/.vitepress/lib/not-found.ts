export interface NotFoundPage {
  title: string
  isNotFound?: boolean
}

export function clearNotFoundTitle(page: NotFoundPage): void {
  page.title = ''
}

export function escapeTitle(title: string): string {
  return title.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

export function withNotFoundTitle(html: string, page: NotFoundPage | undefined, siteTitle: string): string {
  if (!page?.isNotFound) return html
  return html.replace(/<title>[^<]*<\/title>/, `<title>${escapeTitle(siteTitle)}</title>`)
}
