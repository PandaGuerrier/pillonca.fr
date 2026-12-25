import type { HttpContext } from '@adonisjs/core/http'

import Picture from '#picture/models/picture'
import PictureTransformer from '#picture/transformers/picture_transformer'

export default class MarketingController {
  public async handle({ inertia }: HttpContext) {
    /* The first picture fills the hero: the chosen one, or the latest when none is chosen. */
    const pictures = await Picture.query()
      .where('is_active', true)
      .orderBy('is_hero', 'desc')
      .orderBy('created_at', 'desc')

    return inertia.render('marketing/show', {
      pictures: PictureTransformer.transform(pictures),
    })
  }

  public async mentionsLegales({ inertia }: HttpContext) {
    return inertia.render('marketing/mentions-legales', {})
  }

  public async politiqueDeConfidentialite({ inertia }: HttpContext) {
    return inertia.render('marketing/politique-de-confidentialite', {})
  }
}
