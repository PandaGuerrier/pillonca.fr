import { useRef, useState } from 'react'
import { router } from '@inertiajs/react'
import { urlFor } from '~/app/client'
import { Button } from '@workspace/ui/components/button'
import { Progress } from '@workspace/ui/components/progress'
import { fileKey, parseManifest } from '#picture/ui/components/import_manifest'
import { cn } from '@workspace/ui/lib/utils'
import { CheckCircle2, FolderOpen, Loader2, XCircle, UploadCloud } from 'lucide-react'

interface QueuedFile {
  id: string
  file: File
  preview: string
  status: 'pending' | 'uploading' | 'done' | 'error'
}

type Manifest = ReturnType<typeof parseManifest>

const IMAGE_TYPES = ['image/png', 'image/jpeg', 'image/gif', 'image/webp']
const MAX_SIZE = 10 * 1024 * 1024

const EXAMPLE = `[
  {
    "name": "pergola.png",
    "title": "Pergola ronde",
    "description": "Structure rayonnante"
  },
  {
    "name": "pont.png",
    "title": "Pont de jardin",
    "description": null
  }
]`

const isManifest = (file: File) => file.name.toLowerCase().endsWith('.json')
const plural = (count: number) => `${count} photo${count > 1 ? 's' : ''}`

function nameWithoutExt(filename: string) {
  return filename.replace(/\.[^.]+$/, '')
}

function readFileEntry(entry: FileSystemFileEntry): Promise<File> {
  return new Promise((resolve, reject) => entry.file(resolve, reject))
}

function readDirEntries(reader: FileSystemDirectoryReader): Promise<FileSystemEntry[]> {
  return new Promise((resolve, reject) => reader.readEntries(resolve, reject))
}

async function collectFilesFromEntry(entry: FileSystemEntry): Promise<File[]> {
  if (entry.isFile) {
    return [await readFileEntry(entry as FileSystemFileEntry)]
  }
  if (entry.isDirectory) {
    const reader = (entry as FileSystemDirectoryEntry).createReader()
    const files: File[] = []
    let batch: FileSystemEntry[]
    do {
      batch = await readDirEntries(reader)
      for (const child of batch) {
        files.push(...(await collectFilesFromEntry(child)))
      }
    } while (batch.length > 0)
    return files
  }
  return []
}

export function FolderUpload() {
  const [queue, setQueue] = useState<QueuedFile[]>([])
  const [manifest, setManifest] = useState<Manifest | null>(null)
  const [problems, setProblems] = useState<string[]>([])
  const [isDragging, setIsDragging] = useState(false)
  const [isUploading, setIsUploading] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  async function addFiles(files: File[]) {
    const found: string[] = []
    const images: File[] = []

    for (const file of files) {
      if (file.name.startsWith('.')) continue
      if (isManifest(file)) {
        try {
          setManifest(parseManifest(await file.text()))
        } catch (error) {
          found.push(`${file.name} : ${(error as Error).message}`)
        }
      } else if (!IMAGE_TYPES.includes(file.type)) {
        found.push(`${file.name} : format non accepté`)
      } else if (file.size > MAX_SIZE) {
        found.push(`${file.name} : dépasse 10 Mo`)
      } else {
        images.push(file)
      }
    }

    setProblems(found)
    setQueue((prev) => [
      ...prev,
      ...images.map((file) => ({
        id: crypto.randomUUID(),
        file,
        preview: URL.createObjectURL(file),
        status: 'pending' as const,
      })),
    ])
  }

  async function handleDrop(e: React.DragEvent) {
    e.preventDefault()
    setIsDragging(false)
    if (isUploading) return

    /* The browser empties the drop after the first await, so every entry is read before. */
    const entries = Array.from(e.dataTransfer.items)
      .map((item) => item.webkitGetAsEntry())
      .filter((entry) => entry !== null)
    const files = await Promise.all(entries.map(collectFilesFromEntry))
    await addFiles(files.flat())
  }

  function handleInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    void addFiles(Array.from(e.target.files ?? []))
    e.target.value = ''
  }

  const order = manifest ? [...manifest.keys()] : []
  const rank = (file: File) => {
    const index = order.indexOf(fileKey(file.name))
    return index === -1 ? order.length : index
  }
  const items = queue
    .map((item) => {
      const entry = manifest?.get(fileKey(item.file.name))
      return {
        ...item,
        title: entry?.title ?? nameWithoutExt(item.file.name),
        description: entry?.description ?? null,
        unlisted: manifest !== null && !entry,
      }
    })
    .sort((a, b) => rank(a.file) - rank(b.file))

  const queued = new Set(queue.map((item) => fileKey(item.file.name)))
  const missing = manifest
    ? [...manifest].filter(([key]) => !queued.has(key)).map(([, entry]) => entry.name)
    : []

  function uploadOne(item: (typeof items)[number]): Promise<void> {
    const setStatus = (status: QueuedFile['status']) =>
      setQueue((prev) => prev.map((f) => (f.id === item.id ? { ...f, status } : f)))

    return new Promise((resolve) => {
      let succeeded = false
      setStatus('uploading')
      router.post(
        urlFor('pictures.store'),
        {
          title: item.title,
          ...(item.description ? { description: item.description } : {}),
          isActive: true,
          file: item.file,
        },
        {
          forceFormData: true,
          preserveScroll: true,
          preserveState: true,
          onSuccess: () => {
            succeeded = true
          },
          onFinish: () => {
            setStatus(succeeded ? 'done' : 'error')
            resolve()
          },
        }
      )
    })
  }

  /* The site shows the latest picture first, so the list is sent from its end. */
  async function startUpload() {
    setIsUploading(true)
    for (const item of items.filter((f) => f.status !== 'done').reverse()) {
      await uploadOne(item)
    }
    setIsUploading(false)
  }

  function reset() {
    queue.forEach((f) => URL.revokeObjectURL(f.preview))
    setQueue([])
    setManifest(null)
    setProblems([])
  }

  const total = queue.length
  const done = queue.filter((f) => f.status === 'done').length
  const failed = queue.filter((f) => f.status === 'error').length
  const allDone = total > 0 && done === total
  const notices = [
    ...problems,
    ...missing.map((name) => `${name} : dans le JSON, mais absente du dossier`),
  ]

  return (
    <div className="space-y-3">
      <button
        type="button"
        disabled={isUploading}
        onDragOver={(e) => {
          e.preventDefault()
          setIsDragging(true)
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={cn(
          'flex w-full cursor-pointer items-center gap-4 rounded-xl border border-dashed p-4 text-left outline-none transition-colors duration-150 hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50',
          isDragging ? 'border-primary bg-muted' : 'border-foreground/25 bg-card'
        )}
      >
        <FolderOpen className="size-6 shrink-0 text-subtle" strokeWidth={1.5} />
        <span className="text-sm leading-5">
          <span className="block font-medium">Importer un dossier de photos</span>
          <span className="block text-muted-foreground">
            Déposez-le ici ou cliquez pour le choisir. Un fichier JSON, facultatif, peut donner les
            titres et les descriptions.
          </span>
        </span>
      </button>
      <input
        ref={inputRef}
        type="file"
        multiple
        // @ts-ignore — webkitdirectory not in TS types
        webkitdirectory=""
        className="hidden"
        onChange={handleInputChange}
      />

      <details className="text-sm">
        <summary className="w-fit cursor-pointer rounded-md text-muted-foreground transition-colors duration-150 hover:text-foreground">
          Format du fichier JSON
        </summary>
        <pre className="mt-3 overflow-x-auto rounded-lg border bg-card p-4 text-xs leading-5">
          {EXAMPLE}
        </pre>
        <p className="mt-3 text-muted-foreground">
          « name » est le nom exact du fichier, « description » peut être null. Les photos suivent
          l’ordre de la liste. Sans JSON, le nom du fichier devient le titre.
        </p>
      </details>

      {notices.length > 0 && (
        <ul
          role="alert"
          className="max-h-40 space-y-1 overflow-y-auto rounded-xl border border-destructive/30 p-4 text-sm text-destructive"
        >
          {notices.map((notice) => (
            <li key={notice}>{notice}</li>
          ))}
        </ul>
      )}

      {total > 0 && (
        <div className="overflow-hidden rounded-xl border bg-card">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3">
            <p className="text-sm font-medium tabular-nums">
              {allDone
                ? `${plural(done)} importée${done > 1 ? 's' : ''}`
                : `${done} / ${total}${failed ? `, ${failed} en échec` : ''}`}
            </p>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" onClick={reset} disabled={isUploading}>
                {allDone ? 'Fermer' : 'Annuler'}
              </Button>
              {!allDone && (
                <Button size="sm" onClick={startUpload} disabled={isUploading}>
                  {isUploading ? <Loader2 className="animate-spin" /> : <UploadCloud />}
                  {failed && !isUploading ? 'Réessayer' : 'Importer'} {plural(total - done)}
                </Button>
              )}
            </div>
          </div>

          <Progress value={(done / total) * 100} className="h-0.5 rounded-none" />

          <ul className="max-h-80 divide-y overflow-y-auto">
            {items.map((item) => (
              <li key={item.id} className="flex items-center gap-3 px-4 py-3">
                <img
                  src={item.preview}
                  alt=""
                  className="size-10 shrink-0 rounded-md bg-muted object-cover"
                />
                <div className="min-w-0 flex-1 text-sm leading-5">
                  <p className="truncate font-medium">{item.title}</p>
                  <p className="truncate text-muted-foreground">
                    {item.unlisted
                      ? 'Absente du JSON, le nom du fichier sert de titre'
                      : (item.description ?? 'Sans description')}
                  </p>
                </div>
                <StatusIcon status={item.status} />
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

function StatusIcon({ status }: { status: QueuedFile['status'] }) {
  if (status === 'uploading')
    return <Loader2 className="size-4 animate-spin text-muted-foreground shrink-0" />
  if (status === 'done') return <CheckCircle2 className="size-4 text-[#4d8b4a] shrink-0" />
  if (status === 'error') return <XCircle className="size-4 text-destructive shrink-0" />
  return <div className="size-4 rounded-full border-2 border-border shrink-0" />
}
