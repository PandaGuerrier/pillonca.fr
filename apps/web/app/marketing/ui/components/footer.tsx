import { Link } from '@inertiajs/react'
import { cn } from '@workspace/ui/lib/utils'
import { FOCUS_RING } from '#marketing/ui/components/contact_info'

const LINK = cn('rounded-md py-1 transition-colors duration-150 hover:text-foreground', FOCUS_RING)

export default function FooterSection() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between md:px-8">
        <p>© {new Date().getFullYear()} Laurent Pillonca</p>
        <nav className="flex flex-wrap gap-x-6 gap-y-2">
          <Link href="/mentions-legales" className={LINK}>
            Mentions légales
          </Link>
          <Link href="/politique-de-confidentialite" className={LINK}>
            Politique de confidentialité
          </Link>
        </nav>
        <p>Fait par Jules</p>
      </div>
    </footer>
  )
}
