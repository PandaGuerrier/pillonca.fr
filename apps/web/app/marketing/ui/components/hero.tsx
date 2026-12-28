import type { Data } from '@generated/data'
import { cn } from '@workspace/ui/lib/utils'
import { CONTACT, FOCUS_RING } from '#marketing/ui/components/contact_info'

type Picture = Data.Picture.Picture

interface HeroSectionProps {
  /** The large photo, then the small one under the text. Either can be missing. */
  pictures: Picture[]
  onOpen: (picture: Picture) => void
}

export default function HeroSection({ pictures, onOpen }: HeroSectionProps) {
  const [main, second] = pictures

  return (
    <section className="mx-auto max-w-7xl px-4 pb-12 pt-10 md:px-8 md:pb-16 md:pt-12">
      <h1 className="font-display text-[10vw] font-medium leading-[0.98] tracking-[-0.03em] md:text-[4.25rem] lg:text-[5.5rem] xl:text-[7.5rem]">
        Menuisier intérieur <span className="whitespace-nowrap">et extérieur</span>
        <span className="mt-4 block font-sans text-xl font-normal leading-7 tracking-normal text-muted-foreground md:mt-6 md:text-2xl md:leading-8">
          Saint-Palais-de-Négrignac,{' '}
          <span className="whitespace-nowrap">Charente-Maritime (17210)</span>
        </span>
      </h1>

      <div className="mt-8 grid gap-8 md:mt-10 lg:grid-cols-[4fr_8fr]">
        <div className="flex flex-col">
          <p className="max-w-[36rem] text-pretty text-lg leading-7 text-muted-foreground">
            Laurent Pillonca, je suis menuisier intérieur et extérieur. Je réalise des pergolas,
            auvents, abris, terrasses, escaliers et meubles en bois sur mesure. Le devis est offert.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#contact"
              className={cn(
                'flex h-12 items-center rounded-lg bg-primary px-5 font-medium text-primary-foreground transition-[background-color,transform] duration-150 hover:bg-primary/90 active:scale-[0.98]',
                FOCUS_RING
              )}
            >
              Demander un devis
            </a>
            <a
              href={CONTACT.emailHref}
              className={cn(
                'flex h-12 items-center rounded-lg border bg-card px-5 font-medium transition-[background-color,transform] duration-150 hover:bg-muted active:scale-[0.98]',
                FOCUS_RING
              )}
            >
              Écrire un e-mail
            </a>
          </div>

          {second && (
            <HeroPhoto
              picture={second}
              onOpen={onOpen}
              className="mt-8 hidden min-h-48 flex-1 lg:flex"
            />
          )}
        </div>

        {main && <HeroPhoto picture={main} onOpen={onOpen} priority className="aspect-[4/3]" />}
      </div>
    </section>
  )
}

function HeroPhoto({
  picture,
  onOpen,
  priority,
  className,
}: {
  picture: Picture
  onOpen: (picture: Picture) => void
  priority?: boolean
  className?: string
}) {
  return (
    <figure className={cn('flex flex-col', className)}>
      <button
        type="button"
        onClick={() => onOpen(picture)}
        aria-label={`Agrandir la photo : ${picture.title}`}
        className={cn('relative min-h-0 w-full flex-1 cursor-zoom-in rounded-xl', FOCUS_RING)}
      >
        <img
          src={picture.fileUrl || ''}
          alt={picture.title}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
          className="absolute inset-0 size-full rounded-xl bg-muted object-cover"
        />
      </button>
      <figcaption className="mt-3 text-sm leading-5 text-muted-foreground">
        {picture.title}
      </figcaption>
    </figure>
  )
}
