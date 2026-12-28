const SERVICES = [
  {
    title: 'Pergolas et structures bois',
    text: 'Pergolas, auvents de terrasse, abris voiture et kiosques. Je laisse la structure apparente, avec des poteaux et des liens en bois assemblés sur mesure.',
  },
  {
    title: 'Abris et cabanes',
    text: 'Abris de jardin, cabanons, serres adossées, bûchers et cabanes sur pilotis, avec ossature et bardage en bois.',
  },
  {
    title: 'Terrasses et jardin',
    text: 'Terrasses en bois, marches, ponts de jardin et tables d’extérieur, que je dessine pour le terrain et ce qui s’y trouve déjà.',
  },
  {
    title: 'Menuiserie et agencement',
    text: 'Portes, escaliers, claustras, agencement intérieur et meubles en bois, que je fabrique aux dimensions de la pièce.',
  },
]

export default function ServicesSection() {
  return (
    <section id="prestations" className="scroll-mt-16 border-t">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:px-8 md:py-24 lg:grid-cols-[4fr_8fr] lg:gap-8">
        <div>
          <h2 className="max-w-[16ch] font-display text-3xl font-medium leading-tight tracking-[-0.01em] md:text-4xl">
            Menuiserie intérieure et extérieure sur mesure
          </h2>
          <p className="mt-4 max-w-[36rem] text-pretty leading-7 text-muted-foreground">
            Je suis menuisier à Saint-Palais-de-Négrignac, en Charente-Maritime (17210). Je réalise
            des ouvrages en bois, dehors comme à l’intérieur.
          </p>
        </div>

        <dl className="border-t">
          {SERVICES.map((service) => (
            <div key={service.title} className="grid gap-2 border-b py-6 md:grid-cols-2 md:gap-8">
              <dt className="text-lg font-medium leading-7">{service.title}</dt>
              <dd className="text-pretty leading-7 text-muted-foreground">{service.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
