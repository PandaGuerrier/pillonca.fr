import { Link } from '@inertiajs/react'

import AppLayout from '#common/ui/components/app_layout'
import Heading from '#common/ui/components/heading'
import { Main } from '#common/ui/components/main'

import { Button } from '@workspace/ui/components/button'

export default function DashboardPage() {
  return (
    <AppLayout breadcrumbs={[{ label: 'Tableau de bord', href: '/dashboard' }]}>
      <Main>
        <Heading
          title="Tableau de bord"
          description="Ajoutez vos réalisations et choisissez la photo d’accueil du site"
        />
        <div className="mt-6 flex flex-wrap gap-3">
          <Button asChild>
            <Link href="/dashboard/pictures">Gérer les photos</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/">Voir le site</Link>
          </Button>
        </div>
      </Main>
    </AppLayout>
  )
}
