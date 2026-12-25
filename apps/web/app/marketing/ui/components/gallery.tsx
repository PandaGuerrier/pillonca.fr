import { useState } from 'react'
import type { Data } from '@generated/data'
import { cn } from '@workspace/ui/lib/utils'
import { FOCUS_RING } from '#marketing/ui/components/contact_info'

type Picture = Data.Picture.Picture

interface GalleryProps {
  pictures: Picture[]
  onOpen: (picture: Picture) => void
}

/** Splits pictures into rows whose sizes follow `pattern`, never leaving one picture alone. */
function toRows(pictures: Picture[], pattern: number[]) {
  const rows: Picture[][] = []
  let start = 0
  while (start < pictures.length) {
    const size = pattern[rows.length % pattern.length]
    rows.push(pictures.slice(start, start + size))
    start += size
  }
  const last = rows.at(-1)
  if (rows.length > 1 && last?.length === 1 && pattern[(rows.length - 1) % pattern.length] > 1) {
    rows.pop()
    rows.at(-1)!.push(...last)
  }
  return rows
}

export default function GallerySection({ pictures, onOpen }: GalleryProps) {
  return (
    <section id="creations" className="scroll-mt-16 border-t">
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
        <h2 className="font-display text-3xl font-medium leading-tight tracking-[-0.01em] md:text-4xl">
          Mes créations
        </h2>

        {/* The hero shows the first of these from the lg breakpoint, so only smaller screens repeat it. */}
        {pictures.length ? (
          <>
            <Rows rows={toRows(pictures, [1, 2])} onOpen={onOpen} className="lg:hidden" />
            <Rows
              rows={toRows(pictures.slice(1), [2, 3])}
              onOpen={onOpen}
              className="hidden lg:flex"
            />
          </>
        ) : (
          <p className="mt-4 text-muted-foreground">Les photos seront bientôt en ligne</p>
        )}
      </div>
    </section>
  )
}

function Rows({
  rows,
  onOpen,
  className,
}: {
  rows: Picture[][]
  onOpen: (picture: Picture) => void
  className?: string
}) {
  return (
    <div className={cn('mt-10 flex flex-col gap-8 md:gap-10', className)}>
      {rows.map((row) => (
        <div key={row[0].uuid} className="flex gap-3 md:gap-6">
          {row.map((picture) => (
            <Photo key={picture.uuid} picture={picture} onOpen={() => onOpen(picture)} />
          ))}
        </div>
      ))}
    </div>
  )
}

/* Each photo grows with its own ratio, so a row shares one height and nothing is cropped. */
function Photo({ picture, onOpen }: { picture: Picture; onOpen: () => void }) {
  const [ratio, setRatio] = useState(4 / 3)

  const measure = (img: HTMLImageElement | null) => {
    if (img?.complete && img.naturalHeight) setRatio(img.naturalWidth / img.naturalHeight)
  }

  return (
    <figure className="min-w-0" style={{ flex: `${ratio} 1 0%` }}>
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Agrandir la photo : ${picture.title}`}
        className={cn('block w-full cursor-zoom-in rounded-xl', FOCUS_RING)}
      >
        <img
          ref={measure}
          onLoad={(event) => measure(event.currentTarget)}
          src={picture.fileUrl || ''}
          alt={picture.title}
          loading="lazy"
          style={{ aspectRatio: ratio }}
          className="w-full rounded-xl bg-muted object-cover"
        />
      </button>
      <figcaption className="mt-3 text-sm leading-5">
        <span className="font-medium">{picture.title}</span>
        {picture.description && (
          <span className="mt-1 line-clamp-2 text-muted-foreground">{picture.description}</span>
        )}
      </figcaption>
    </figure>
  )
}
