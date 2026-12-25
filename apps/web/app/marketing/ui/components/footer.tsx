import { Link } from '@inertiajs/react'
import { cn } from '@workspace/ui/lib/utils'
import { FOCUS_RING } from '#marketing/ui/components/contact_info'

const LINK = cn('rounded-md py-1 transition-colors duration-150 hover:text-foreground', FOCUS_RING)

export default function FooterSection({ className }: { className?: string }) {
  return (
    <footer className={cn('border-t', className)}>
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-8 text-sm text-muted-foreground md:px-8">
        <p>© {new Date().getFullYear()} Laurent Pillonca</p>
        <nav className="flex w-full flex-wrap justify-between gap-x-4 gap-y-2 max-md:order-first md:w-auto md:gap-x-6">
          <Link href="/mentions-legales" className={LINK}>
            Mentions légales
          </Link>
          <Link href="/politique-de-confidentialite" className={LINK}>
            Politique de confidentialité
          </Link>
        </nav>
        <a href="https://juleslofficial.fr" target="_blank" rel="noopener" className={LINK}>
          Fait par Jules Lofficial
        </a>
      </div>
    </footer>
  )
}
