export interface ManifestEntry {
  title: string
  description: string | null
}

/** macOS stores accents decomposed, so names are normalized before they are compared. */
export function fileKey(name: string) {
  return (name.split('/').at(-1) ?? name).normalize('NFC').toLowerCase()
}

/** Reads `[{ "name": "photo.png", "title": "…", "description": "…" | null }]`. */
export function parseManifest(json: string): Map<string, ManifestEntry & { name: string }> {
  let rows: unknown
  try {
    rows = JSON.parse(json)
  } catch {
    throw new Error('ce n’est pas un JSON valide')
  }
  if (!Array.isArray(rows)) throw new Error('il doit contenir une liste [ … ]')

  const entries = new Map<string, ManifestEntry & { name: string }>()
  rows.forEach((row, index) => {
    const at = `élément ${index + 1}`
    const { name, title, description } = (row ?? {}) as Record<string, unknown>

    if (typeof name !== 'string' || !name.trim()) throw new Error(`${at} : « name » manque`)
    if (typeof title !== 'string' || !title.trim()) throw new Error(`${at} : « title » manque`)
    if (title.trim().length > 255) throw new Error(`${at} : « title » dépasse 255 caractères`)
    if (description !== null && description !== undefined && typeof description !== 'string') {
      throw new Error(`${at} : « description » doit être un texte ou null`)
    }
    if (description && description.trim().length > 2000) {
      throw new Error(`${at} : « description » dépasse 2000 caractères`)
    }

    const key = fileKey(name.trim())
    if (entries.has(key)) throw new Error(`${at} : « ${name} » apparaît deux fois`)
    entries.set(key, {
      name: name.trim(),
      title: title.trim(),
      description: description?.trim() || null,
    })
  })
  return entries
}
