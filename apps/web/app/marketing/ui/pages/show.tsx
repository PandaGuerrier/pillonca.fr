import type { InertiaProps } from '#core/ui/types'
import type { Data } from '@generated/data'

import { useState } from 'react'
import { Head } from '@inertiajs/react'
import { AnimatePresence } from 'motion/react'
import HeaderSection from '#marketing/ui/components/header'
import HeroSection from '#marketing/ui/components/hero'
import GallerySection from '#marketing/ui/components/gallery'
import ServicesSection from '#marketing/ui/components/services'
import ContactSection from '#marketing/ui/components/contact'
import { Lightbox } from '#marketing/ui/components/lightbox'
import { FloatingContact } from '#marketing/ui/components/floating_contact'
import FooterSection from '#marketing/ui/components/footer'
import { ServiceAreaMap } from '#marketing/ui/components/service_area_map'

type PageProps = InertiaProps<{
  pictures: Data.Picture.Picture[]
}>

const TITLE = 'Menuisier à Saint-Palais-de-Négrignac (17210) | Laurent Pillonca'
const DESCRIPTION =
  'Menuisier intérieur et extérieur à Saint-Palais-de-Négrignac, Charente-Maritime (17210) : pergolas, auvents, abris de jardin, kiosques, terrasses, escaliers et meubles en bois sur mesure. Devis gratuit.'

export default function Page({ pictures }: PageProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const heroPictures = pictures.slice(0, 2)
  const others = pictures.slice(1)
  const open = (picture: Data.Picture.Picture) => setOpenIndex(pictures.indexOf(picture))

  const step = (by: number) =>
    setOpenIndex((i) => ((i ?? 0) + by + pictures.length) % pictures.length)

  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:url" content="https://pillonca.fr/" />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESCRIPTION} />
        <link rel="canonical" href="https://pillonca.fr/" />
      </Head>
      <div className="atelier min-h-screen bg-background text-foreground">
        <HeaderSection />
        <main>
          <HeroSection pictures={heroPictures} onOpen={open} />
          {others.length > 0 || pictures.length === 0 ? (
            <GallerySection pictures={others} onOpen={open} />
          ) : null}
          <ServicesSection />
        </main>
        {/* The map runs behind the contact details and the footer links. */}
        <div className="relative overflow-hidden border-t bg-muted">
          <div className="pointer-events-none absolute inset-0 mx-auto max-w-7xl">
            <ServiceAreaMap className="absolute -left-6 bottom-32 w-[528px] max-w-none md:bottom-20 lg:-top-[196px] lg:bottom-auto lg:left-auto lg:right-8 lg:w-[720px]" />
          </div>
          <div className="relative">
            <ContactSection />
            <FooterSection className="border-t-0 pb-16" />
          </div>
        </div>
        <FloatingContact />
        <AnimatePresence>
          {openIndex !== null && (
            <Lightbox
              pictures={pictures}
              index={openIndex}
              onClose={() => setOpenIndex(null)}
              onPrev={() => step(-1)}
              onNext={() => step(1)}
            />
          )}
        </AnimatePresence>
      </div>
    </>
  )
}
