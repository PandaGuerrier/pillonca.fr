import type { HttpContext } from '@adonisjs/core/http'

import Picture from '#picture/models/picture'

const SITE_URL = 'https://pillonca.fr'

const escapeXml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

export default class SitemapController {
  /** Only the home page is indexed. Its photos are listed for Google Images. */
  public async handle({ response }: HttpContext) {
    const pictures = await Picture.query()
      .where('is_active', true)
      .orderBy('is_hero', 'desc')
      .orderBy('created_at', 'desc')

    const images = pictures
      .map((picture) => picture.file?.getVariant('webp')?.url)
      .filter((url) => !!url)
      .map((url) => new URL(url!, SITE_URL).href)
      .map((url) => `    <image:image><image:loc>${escapeXml(url)}</image:loc></image:image>`)

    const lastChange = Math.max(
      0,
      ...pictures.map((picture) => (picture.updatedAt ?? picture.createdAt).toMillis())
    )
    const lastmod = lastChange
      ? [`    <lastmod>${new Date(lastChange).toISOString()}</lastmod>`]
      : []

    return response
      .header('Content-Type', 'application/xml; charset=utf-8')
      .send(
        [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
          '  <url>',
          `    <loc>${SITE_URL}/</loc>`,
          ...lastmod,
          ...images,
          '  </url>',
          '</urlset>',
          '',
        ].join('\n')
      )
  }
}
