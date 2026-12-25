import { Mail, MapPin, Phone } from 'lucide-react'
import { cn } from '@workspace/ui/lib/utils'
import { CONTACT, FOCUS_RING } from '#marketing/ui/components/contact_info'

const ICON = 'size-[18px] shrink-0 text-subtle'
const LINK = 'rounded-md transition-colors duration-150 hover:text-primary'

export default function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-16">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 pb-72 pt-16 md:grid-cols-[1fr_auto] md:px-8 md:pt-24 lg:items-end lg:py-36">
        <div className="lg:max-w-96 xl:max-w-none">
          <h2 className="font-display text-3xl font-medium leading-tight tracking-[-0.01em] md:text-4xl">
            Me contacter
          </h2>
          <p className="mt-4 text-lg leading-7 text-muted-foreground">
            Je fais votre devis gratuitement, par téléphone ou par e-mail
          </p>
          <p className="mt-2 text-lg leading-7 text-muted-foreground">
            Je travaille dans toute la <span className="whitespace-nowrap">Nouvelle-Aquitaine</span>
          </p>
        </div>

        <ul className="flex flex-col gap-4">
          <li className="flex items-center gap-3">
            <Phone className={ICON} strokeWidth={1.5} aria-hidden />
            <a
              href={CONTACT.phoneHref}
              className={cn(
                'whitespace-nowrap font-display text-3xl font-medium tabular-nums',
                LINK,
                FOCUS_RING
              )}
            >
              {CONTACT.phone}
            </a>
          </li>
          <li className="flex items-center gap-3">
            <Mail className={ICON} strokeWidth={1.5} aria-hidden />
            <a href={CONTACT.emailHref} className={cn('py-1', LINK, FOCUS_RING)}>
              {CONTACT.email}
            </a>
          </li>
          <li className="flex items-center gap-3 text-muted-foreground">
            <MapPin className={ICON} strokeWidth={1.5} aria-hidden />
            {CONTACT.location}
          </li>
        </ul>
      </div>
    </section>
  )
}
