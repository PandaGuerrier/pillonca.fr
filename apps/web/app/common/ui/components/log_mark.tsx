import { useId } from 'react'

import { cn } from '@workspace/ui/lib/utils'

const AXE = 'M-5 -6 H5 V-2.2 H47 V2.2 H5 L8.5 17 Q0 19.6 -8.5 17 L-5 2.2 Z'
const AXE_TRANSFORM = 'translate(36 37.6) rotate(-35)'

/* Le billot et la hachette plantée dessus. */
export function LogMark({ className }: { className?: string }) {
  const id = useId()
  const notch = `${id}-notch`
  const top = `${id}-top`

  return (
    <svg
      viewBox="10 11 80 80"
      className={cn('size-7 shrink-0 text-primary', className)}
      fill="currentColor"
      aria-hidden
    >
      <defs>
        <mask id={notch} maskUnits="userSpaceOnUse" x="0" y="0" width="96" height="96">
          <rect width="96" height="96" fill="#fff" />
          <path d={AXE} transform={AXE_TRANSFORM} fill="#000" stroke="#000" strokeWidth="6" />
        </mask>
        <mask id={top} maskUnits="userSpaceOnUse" x="0" y="0" width="96" height="96">
          <rect width="96" height="96" fill="#fff" />
          <ellipse cx="48" cy="55" rx="22" ry="7" fill="#000" stroke="#000" strokeWidth="6" />
        </mask>
      </defs>
      <path d="M26 55 V83 A22 7 0 0 0 70 83 V55 Z" mask={`url(#${top})`} />
      <ellipse cx="48" cy="55" rx="22" ry="7" mask={`url(#${notch})`} />
      <path d={AXE} transform={AXE_TRANSFORM} />
    </svg>
  )
}
