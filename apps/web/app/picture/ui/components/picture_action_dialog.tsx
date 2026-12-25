import { useForm } from '@inertiajs/react'
import { useEffect, useRef, useState } from 'react'

import { urlFor } from '~/app/client'

import { Button } from '@workspace/ui/components/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@workspace/ui/components/dialog'
import { Field, FieldLabel } from '@workspace/ui/components/field'
import { FieldErrorBag } from '@workspace/ui/components/field-error-bag'
import { Input } from '@workspace/ui/components/input'
import { Progress } from '@workspace/ui/components/progress'
import { Textarea } from '@workspace/ui/components/textarea'
import { Switch } from '@workspace/ui/components/switch'
import { ImageIcon, RefreshCwIcon } from 'lucide-react'
import { toast } from '@workspace/ui/hooks/use-toast'
import { cn } from '@workspace/ui/lib/utils'

export interface Picture {
  uuid: string
  title: string
  description: string | null
  isActive: boolean
  isHero: boolean
  fileUrl: string | null
  createdAt: string
  updatedAt: string | null
}

const ACCEPTED_TYPES = ['image/png', 'image/jpeg', 'image/gif', 'image/webp']

interface Props {
  open: boolean
  onOpenChange: (open: boolean) => void
  currentRow?: Picture
}

export function PictureActionDialog({ open, onOpenChange, currentRow }: Props) {
  const isEdit = !!currentRow
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = useState(false)
  const [preview, setPreview] = useState<string | null>(currentRow?.fileUrl ?? null)

  const { data, setData, errors, post, put, progress, clearErrors, reset, processing } = useForm<{
    title: string
    description: string
    isActive: boolean
    isHero: boolean
    file: File | null
  }>({
    title: currentRow?.title ?? '',
    description: currentRow?.description ?? '',
    isActive: currentRow?.isActive ?? true,
    isHero: currentRow?.isHero ?? false,
    file: null,
  })

  useEffect(() => {
    if (open) {
      setPreview(currentRow?.fileUrl ?? null)
    }
  }, [open, currentRow])

  function selectFile(file: File | undefined) {
    if (!file) return
    setData('file', file)
    clearErrors('file')
    setPreview(URL.createObjectURL(file))
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault()
    setDragging(false)
    const file = e.dataTransfer.files[0]
    if (file && ACCEPTED_TYPES.includes(file.type)) selectFile(file)
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()

    const url = isEdit
      ? urlFor('pictures.update', { id: currentRow!.uuid })
      : urlFor('pictures.store')

    const method = isEdit ? put : post

    method(url, {
      forceFormData: true,
      preserveScroll: true,
      onSuccess: () => {
        onOpenChange(false)
        setTimeout(() => {
          reset()
          clearErrors()
          setPreview(null)
        }, 300)
        toast(isEdit ? 'Photo mise à jour' : 'Photo ajoutée', {
          description: data.title,
        })
      },
    })
  }

  function handleClose(state: boolean) {
    onOpenChange(state)
    if (!state) {
      setTimeout(() => {
        reset()
        clearErrors()
        setPreview(currentRow?.fileUrl ?? null)
      }, 300)
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader className="text-left">
          <DialogTitle>{isEdit ? 'Modifier la photo' : 'Ajouter une photo'}</DialogTitle>
          <DialogDescription>
            {isEdit
              ? 'Modifiez l’image, le texte ou la visibilité'
              : 'Elle apparaîtra dans la galerie « Mes créations »'}
          </DialogDescription>
        </DialogHeader>

        <div className="-mx-4 max-h-[72dvh] overflow-y-auto px-4 py-1">
          <form id="picture-form" onSubmit={handleSubmit} className="space-y-5">
            <Field>
              <FieldLabel htmlFor="file">Image</FieldLabel>
              <button
                id="file"
                type="button"
                onClick={() => fileInputRef.current?.click()}
                onDragOver={(e) => {
                  e.preventDefault()
                  setDragging(true)
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={handleDrop}
                className={cn(
                  'relative h-44 overflow-hidden rounded-lg border bg-muted/40 outline-none transition-colors duration-150',
                  'hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50',
                  !preview && 'border-dashed border-foreground/25',
                  dragging && 'border-ring bg-muted',
                  errors.file && 'border-destructive'
                )}
              >
                {preview ? (
                  <>
                    <img src={preview} alt="Aperçu" className="size-full object-contain" />
                    <span className="absolute bottom-2 right-2 flex h-8 items-center gap-2 rounded-md border bg-popover px-3 text-sm font-medium">
                      <RefreshCwIcon className="size-4" strokeWidth={1.5} />
                      Changer l’image
                    </span>
                  </>
                ) : (
                  <span className="flex h-full flex-col items-center justify-center gap-1">
                    <ImageIcon className="mb-2 size-6 text-muted-foreground" strokeWidth={1.5} />
                    <span className="text-sm font-medium">Choisir une image ou la déposer ici</span>
                    <span className="text-sm text-muted-foreground">
                      PNG, JPG, GIF ou WebP, 10 Mo maximum
                    </span>
                  </span>
                )}
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept={ACCEPTED_TYPES.join(',')}
                className="hidden"
                onChange={(e) => {
                  selectFile(e.target.files?.[0])
                  e.target.value = ''
                }}
              />
              <FieldErrorBag errors={errors} field="file" />
            </Field>

            <Field>
              <FieldLabel htmlFor="title">Titre</FieldLabel>
              <Input
                id="title"
                placeholder="Pergola sur terrasse"
                value={data.title}
                onChange={(e) => setData('title', e.target.value)}
                className={cn(errors.title && 'border-destructive')}
              />
              <FieldErrorBag errors={errors} field="title" />
            </Field>

            <Field>
              <FieldLabel htmlFor="description">
                Description
                <span className="font-normal text-muted-foreground">facultatif</span>
              </FieldLabel>
              <Textarea
                id="description"
                placeholder="Essence de bois, dimensions, lieu"
                rows={3}
                value={data.description}
                onChange={(e) => setData('description', e.target.value)}
                className={cn(errors.description && 'border-destructive')}
              />
              <FieldErrorBag errors={errors} field="description" />
            </Field>

            <div className="divide-y rounded-lg border bg-muted/40">
              <SwitchRow
                id="isActive"
                label="Visible sur le site"
                hint={
                  data.isActive
                    ? 'Les visiteurs verront cette photo'
                    : 'La photo reste masquée aux visiteurs'
                }
                checked={data.isActive}
                onChange={(isActive) =>
                  setData((prev) => ({ ...prev, isActive, isHero: isActive && prev.isHero }))
                }
              />
              <SwitchRow
                id="isHero"
                label="Photo d’accueil"
                hint={
                  data.isHero
                    ? 'En grand en haut du site, à la place de l’actuelle'
                    : 'Sans photo choisie, le site affiche la plus récente'
                }
                checked={data.isHero}
                onChange={(isHero) =>
                  setData((prev) => ({ ...prev, isHero, isActive: isHero || prev.isActive }))
                }
              />
            </div>

            {progress && (
              <Progress value={progress.percentage} max={100} className="h-1.5 w-full rounded" />
            )}
          </form>
        </div>

        <DialogFooter className="gap-y-2">
          <DialogClose asChild>
            <Button variant="outline" disabled={processing}>
              Annuler
            </Button>
          </DialogClose>
          <Button type="submit" form="picture-form" disabled={processing}>
            {isEdit ? 'Enregistrer' : 'Ajouter'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

function SwitchRow({
  id,
  label,
  hint,
  checked,
  onChange,
}: {
  id: string
  label: string
  hint: string
  checked: boolean
  onChange: (checked: boolean) => void
}) {
  return (
    <label htmlFor={id} className="flex cursor-pointer items-center justify-between gap-4 p-4">
      <span>
        <span className="block text-sm font-medium">{label}</span>
        <span id={`${id}-hint`} className="mt-1 block text-sm text-muted-foreground">
          {hint}
        </span>
      </span>
      <Switch
        id={id}
        aria-describedby={`${id}-hint`}
        checked={checked}
        onCheckedChange={onChange}
      />
    </label>
  )
}
