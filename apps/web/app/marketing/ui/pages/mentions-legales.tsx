import { Head } from '@inertiajs/react'
import LegalLayout from '#marketing/ui/components/legal-layout'

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-10">
      <h2 className="mb-3 text-lg font-medium">{title}</h2>
      <div className="space-y-2 leading-7 text-muted-foreground">{children}</div>
    </section>
  )
}

function Divider() {
  return <div className="border-t mb-10" />
}

export default function MentionsLegales() {
  return (
    <>
      <Head>
        <title>Mentions légales — Laurent Pillonca</title>
        <meta
          name="description"
          content="Mentions légales du site pillonca.fr — Laurent Pillonca, menuisier artisan en Charente-Maritime."
        />
        <meta name="robots" content="noindex, follow" />
      </Head>
      <LegalLayout title="Mentions légales">
        <Section title="Éditeur du site">
          <p>
            <span className="text-subtle">Nom :</span> Laurent Pillonca
          </p>
          <p>
            <span className="text-subtle">Activité :</span> Menuisier artisan
          </p>
          <p>
            <span className="text-subtle">Adresse :</span> 17210 Saint-Palais-de-Négrignac,
            Charente-Maritime
          </p>
          <p>
            <span className="text-subtle">Téléphone :</span>{' '}
            <a
              href="tel:+33675374522"
              className="text-foreground underline underline-offset-4 transition-colors duration-150 hover:text-primary"
            >
              06 75 37 45 22
            </a>
          </p>
          <p>
            <span className="text-subtle">Email :</span>{' '}
            <a
              href="mailto:lpillonca29@gmail.com"
              className="text-foreground underline underline-offset-4 transition-colors duration-150 hover:text-primary"
            >
              lpillonca29@gmail.com
            </a>
          </p>
          <p>
            <span className="text-subtle">SIRET :</span> 53751411900057
          </p>
          <p>
            <span className="text-subtle">Directeur de publication :</span> Laurent Pillonca
          </p>
        </Section>

        <Divider />

        <Section title="Hébergement">
          <p>
            <span className="text-subtle">Hébergeur :</span> OVH SAS (OVHcloud)
          </p>
          <p>
            <span className="text-subtle">Adresse :</span> 2 rue Kellermann, 59100 Roubaix, France
          </p>
        </Section>

        <Divider />

        <Section title="Propriété intellectuelle">
          <p>
            L'ensemble du contenu de ce site (photographies, textes, design) est la propriété
            exclusive de Laurent Pillonca et est protégé par les lois françaises et internationales
            relatives au droit d'auteur et à la propriété intellectuelle.
          </p>
          <p>
            Toute reproduction, représentation, modification, publication ou adaptation de tout ou
            partie des éléments du site, quel que soit le moyen ou le procédé utilisé, est interdite
            sans l'autorisation préalable et écrite de Laurent Pillonca.
          </p>
        </Section>

        <Divider />

        <Section title="Limitation de responsabilité">
          <p>
            Laurent Pillonca s'efforce d'assurer l'exactitude et la mise à jour des informations
            diffusées sur ce site. Cependant, il ne peut garantir l'exactitude, la précision ou
            l'exhaustivité des informations mises à disposition.
          </p>
          <p>
            En conséquence, Laurent Pillonca décline toute responsabilité pour toute imprécision,
            inexactitude ou omission portant sur des informations disponibles sur ce site.
          </p>
        </Section>

        <Divider />

        <Section title="Droit applicable">
          <p>
            Les présentes mentions légales sont soumises au droit français. En cas de litige, les
            tribunaux français seront seuls compétents.
          </p>
          <p className="text-subtle">Dernière mise à jour : mai 2026</p>
        </Section>
      </LegalLayout>
    </>
  )
}
