import { beforeCreate, column } from '@adonisjs/lucid/orm'
import { attachment } from '@jrmc/adonis-attachment'
import type { Attachment } from '@jrmc/adonis-attachment/types/attachment'
import { randomUUID } from 'node:crypto'

import BaseModel from '#common/models/base_model'

export default class Picture extends BaseModel {
  @column({ isPrimary: true })
  declare uuid: string

  @attachment({ preComputeUrl: true, variants: ['webp'] })
  declare file: Attachment

  @column()
  declare title: string

  @column()
  declare description: string | null

  @column()
  declare isActive: boolean

  /** Shown at the top of the home page. At most one picture has it. */
  @column()
  declare isHero: boolean

  /** Frees the hero spot before another picture takes it. */
  public static async clearHero() {
    await this.query().where('is_hero', true).update({ is_hero: false })
  }

  @beforeCreate()
  public static assignUuid(picture: Picture) {
    picture.uuid = randomUUID()
  }
}
