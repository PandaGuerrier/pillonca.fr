import { Link } from '@adonisjs/inertia/react'

import { LogMark } from '#common/ui/components/log_mark'

export function AppLogo() {
  return (
    <Link route="marketing.show" prefetch className="flex items-center gap-3">
      <span className="flex size-8 shrink-0 items-center justify-center">
        <LogMark className="size-8!" />
      </span>
      <span className="font-display text-xl font-semibold leading-none">Pillonca</span>
    </Link>
  )
}
