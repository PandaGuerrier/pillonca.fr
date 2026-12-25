import { Mail, Phone } from 'lucide-react'
import { cn } from '@workspace/ui/lib/utils'
import { CONTACT, FOCUS_RING } from '#marketing/ui/components/contact_info'

const BUTTON = cn(
  'flex size-12 items-center justify-center rounded-lg shadow-md shadow-black/10 transition-[background-color,transform] duration-150 active:scale-[0.98]',
  FOCUS_RING
)

/** Phone and e-mail buttons that stay in the bottom right corner. */
export function FloatingContact() {
  return (
    <div className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-30 flex gap-3 md:bottom-6 md:right-6">
      <a
        href={CONTACT.emailHref}
        aria-label={`Écrire un e-mail à ${CONTACT.email}`}
        title={CONTACT.email}
        className={cn(BUTTON, 'border bg-card hover:bg-muted')}
      >
        <Mail className="size-5" strokeWidth={1.5} aria-hidden />
      </a>
      <a
        href={CONTACT.phoneHref}
        aria-label={`Appeler le ${CONTACT.phone}`}
        title={CONTACT.phone}
        className={cn(BUTTON, 'bg-primary text-primary-foreground hover:bg-[#743c18]')}
      >
        <Phone className="size-5" strokeWidth={1.5} aria-hidden />
      </a>
    </div>
  )
}
