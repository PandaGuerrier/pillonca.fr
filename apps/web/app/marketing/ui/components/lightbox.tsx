import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, MotionConfig } from 'motion/react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { Data } from '@generated/data'

interface LightboxProps {
  pictures: Data.Picture.Picture[]
  index: number
  onClose: () => void
  onPrev: () => void
  onNext: () => void
}

const BUTTON =
  'flex size-11 items-center justify-center rounded-lg text-[#efe9de] outline-none transition-colors duration-150 hover:bg-[#efe9de]/10 focus-visible:ring-2 focus-visible:ring-[#efe9de]'

const EASE = [0.22, 1, 0.36, 1] as const

/* The first photo grows in, the next ones slide from the side they come from. */
const PHOTO = {
  enter: (direction: number) =>
    direction ? { opacity: 0, x: direction * 80, scale: 1 } : { opacity: 0, x: 0, scale: 0.96 },
  center: { opacity: 1, x: 0, scale: 1 },
  exit: (direction: number) => ({ opacity: 0, x: direction * -80 }),
}

export function Lightbox({ pictures, index, onClose, onPrev, onNext }: LightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const picture = pictures[index]
  const hasMany = pictures.length > 1
  const [direction, setDirection] = useState(0)
  const wheel = useRef({ last: 0, moved: false })
  const pressedBackdrop = useRef(false)

  const go = (to: 1 | -1) => {
    if (!hasMany) return
    setDirection(to)
    if (to === 1) onNext()
    else onPrev()
  }

  /* One scroll gesture moves one photo, however long the trackpad keeps gliding. */
  const handleWheel = (event: React.WheelEvent) => {
    if (event.ctrlKey) return
    const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY
    if (event.timeStamp - wheel.current.last > 150) wheel.current.moved = false
    wheel.current.last = event.timeStamp
    if (wheel.current.moved || Math.abs(delta) < 8) return
    wheel.current.moved = true
    go(delta > 0 ? 1 : -1)
  }

  /* Neighbours are loaded ahead, so a photo is ready when it slides in. */
  useEffect(() => {
    for (const by of [1, -1]) {
      const url = pictures[(index + by + pictures.length) % pictures.length].fileUrl
      if (url) new Image().src = url
    }
  }, [index, pictures])

  /* The native modal dialog traps focus and gives it back to the photo on close.
     A layout effect closes it before React removes the node, which that needs. */
  useLayoutEffect(() => {
    const dialog = dialogRef.current
    dialog?.showModal()
    const { overflow } = document.documentElement.style
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = overflow
      dialog?.close()
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <motion.dialog
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25, ease: EASE }}
        onWheel={handleWheel}
        ref={dialogRef}
        aria-label={picture.title}
        onCancel={(event) => {
          event.preventDefault()
          onClose()
        }}
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft') go(-1)
          if (event.key === 'ArrowRight') go(1)
        }}
        className="fixed inset-0 m-0 flex h-dvh max-h-none w-full max-w-none flex-col overflow-hidden bg-[#161513] text-[#efe9de] outline-none"
      >
        <div className="flex shrink-0 items-center justify-between py-2 pl-4 pr-2 md:pl-6 md:pr-4">
          <span className="text-sm tabular-nums text-[#aaa398]">
            {index + 1} / {pictures.length}
          </span>
          <button type="button" onClick={onClose} aria-label="Fermer" className={BUTTON}>
            <X className="size-[18px]" strokeWidth={1.5} />
          </button>
        </div>

        <div className="relative min-h-0 flex-1">
          <AnimatePresence custom={direction}>
            <motion.div
              key={picture.uuid}
              custom={direction}
              variants={PHOTO}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.4, ease: EASE }}
              /* A drag that ends beside the photo is not a click on the backdrop. */
              onPointerDown={(event) => {
                pressedBackdrop.current = event.target === event.currentTarget
              }}
              onClick={(event) => {
                if (pressedBackdrop.current && event.target === event.currentTarget) onClose()
              }}
              className="absolute inset-0 flex items-center justify-center px-4 md:px-16"
            >
              <motion.img
                src={picture.fileUrl || ''}
                alt={picture.title}
                draggable={false}
                drag={hasMany ? 'x' : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.5}
                onDragEnd={(_, { offset, velocity }) => {
                  if (Math.abs(offset.x) > 80 || Math.abs(velocity.x) > 500) {
                    go(offset.x < 0 ? 1 : -1)
                  }
                }}
                className="max-h-full max-w-full select-none rounded-xl"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex shrink-0 items-center justify-between gap-4 p-4 md:px-6">
          <div className="min-w-0 text-sm leading-5" aria-live="polite">
            <p className="font-medium">{picture.title}</p>
            {picture.description && <p className="mt-1 text-[#aaa398]">{picture.description}</p>}
          </div>
          {hasMany && (
            <div className="flex shrink-0 gap-1">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Photo précédente"
                className={BUTTON}
              >
                <ChevronLeft className="size-[18px]" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Photo suivante"
                className={BUTTON}
              >
                <ChevronRight className="size-[18px]" strokeWidth={1.5} />
              </button>
            </div>
          )}
        </div>
      </motion.dialog>
    </MotionConfig>
  )
}
