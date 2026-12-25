import { Link } from '@inertiajs/react'
import { Phone } from 'lucide-react'
import { cn } from '@workspace/ui/lib/utils'
import { LogMark } from '#common/ui/components/log_mark'
import { CONTACT, FOCUS_RING } from '#marketing/ui/components/contact_info'

export default function HeaderSection() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 md:px-8">
        <Link href="/" className={cn('flex items-center gap-2.5 rounded-md', FOCUS_RING)}>
          <LogMark className="size-9" />
          <span className="font-display text-xl font-semibold leading-none">Laurent Pillonca</span>
        </Link>

        <nav className="flex items-center gap-6 text-sm">
          <a
            href="/#creations"
            className={cn(
              'hidden rounded-md text-muted-foreground transition-colors duration-150 hover:text-foreground md:inline',
              FOCUS_RING
            )}
          >
            Mes créations
          </a>
          <a
            href="/#prestations"
            className={cn(
              'hidden rounded-md text-muted-foreground transition-colors duration-150 hover:text-foreground md:inline',
              FOCUS_RING
            )}
          >
            Prestations
          </a>
          <a
            href="/#contact"
            className={cn(
              'hidden rounded-md text-muted-foreground transition-colors duration-150 hover:text-foreground md:inline',
              FOCUS_RING
            )}
          >
            Contact
          </a>
          <a
            href={CONTACT.phoneHref}
            className={cn(
              'flex h-10 items-center gap-2 whitespace-nowrap rounded-lg border bg-card px-4 font-medium tabular-nums transition-colors duration-150 hover:bg-muted',
              FOCUS_RING
            )}
          >
            <Phone className="size-4 text-subtle" strokeWidth={1.5} aria-hidden />
            {CONTACT.phone}
          </a>
        </nav>
      </div>
    </header>
  )
}
