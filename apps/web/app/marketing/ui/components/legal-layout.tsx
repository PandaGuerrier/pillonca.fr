import { Link } from '@inertiajs/react'
import { ArrowLeft } from 'lucide-react'
import { cn } from '@workspace/ui/lib/utils'
import HeaderSection from '#marketing/ui/components/header'
import FooterSection from '#marketing/ui/components/footer'
import { FOCUS_RING } from '#marketing/ui/components/contact_info'

interface LegalLayoutProps {
  title: string
  children: React.ReactNode
}

export default function LegalLayout({ title, children }: LegalLayoutProps) {
  return (
    <div className="atelier flex min-h-screen flex-col bg-background text-foreground">
      <HeaderSection />

      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 md:px-8 md:py-16">
        <Link
          href="/"
          className={cn(
            'mb-8 inline-flex items-center gap-2 rounded-md text-sm text-muted-foreground transition-colors duration-150 hover:text-foreground',
            FOCUS_RING
          )}
        >
          <ArrowLeft className="size-4" strokeWidth={1.5} aria-hidden />
          Retour
        </Link>

        <h1 className="mb-12 font-display text-3xl font-medium leading-tight tracking-[-0.01em] md:text-4xl">
          {title}
        </h1>

        {children}
      </main>

      <FooterSection />
    </div>
  )
}
