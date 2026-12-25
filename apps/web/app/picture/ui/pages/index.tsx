import { useState } from 'react'
import { router } from '@inertiajs/react'
import { useDebounceCallback } from 'usehooks-ts'

import { urlFor } from '~/app/client'
import type { InertiaProps } from '#core/ui/types'
import AppLayout from '#common/ui/components/app_layout'
import Heading from '#common/ui/components/heading'
import { Main } from '#common/ui/components/main'

import { PictureActionDialog, type Picture } from '#picture/ui/components/picture_action_dialog'
import { PictureDeleteDialog } from '#picture/ui/components/picture_delete_dialog'
import { FolderUpload } from '#picture/ui/components/folder_upload'

import { Button } from '@workspace/ui/components/button'
import { Input } from '@workspace/ui/components/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@workspace/ui/components/select'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@workspace/ui/components/dropdown-menu'
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronsLeftIcon,
  ChevronsRightIcon,
  HouseIcon,
  ImageIcon,
  MoreHorizontalIcon,
  PencilIcon,
  PlusIcon,
  SearchIcon,
  Trash2Icon,
} from 'lucide-react'
import { toast } from '@workspace/ui/hooks/use-toast'
import { cn } from '@workspace/ui/lib/utils'

type PageProps = InertiaProps<{
  pictures: {
    data: Picture[]
    metadata: {
      total: number
      perPage: number
      currentPage: number
      lastPage: number
    }
  }
  q?: string
}>

type DialogState = 'create' | 'edit' | 'delete' | null

const ROUTE = '/dashboard/pictures'

function navigate(params: Record<string, unknown>) {
  router.get(ROUTE, params, {
    preserveState: true,
    preserveScroll: true,
    replace: true,
    only: ['pictures', 'q'],
  })
}

export default function PictureIndexPage({ pictures, q }: PageProps) {
  const [dialogState, setDialogState] = useState<DialogState>(null)
  const [currentRow, setCurrentRow] = useState<Picture | null>(null)
  const [search, setSearch] = useState(q ?? '')

  const { currentPage, lastPage, perPage, total } = pictures.metadata

  const debouncedSearch = useDebounceCallback((value: string) => {
    navigate({ q: value || undefined, perPage })
  }, 300)

  function handleSearch(value: string) {
    setSearch(value)
    debouncedSearch(value)
  }

  function goToPage(page: number) {
    navigate({ page, perPage, q: search || undefined })
  }

  function setPerPage(value: number) {
    navigate({ page: 1, perPage: value, q: search || undefined })
  }

  function openEdit(picture: Picture) {
    setCurrentRow(picture)
    setDialogState('edit')
  }

  function openDelete(picture: Picture) {
    setCurrentRow(picture)
    setDialogState('delete')
  }

  function toggleHero(picture: Picture) {
    router.put(
      urlFor('pictures.update', { id: picture.uuid }),
      {
        title: picture.title,
        description: picture.description ?? undefined,
        isActive: picture.isActive || !picture.isHero,
        isHero: !picture.isHero,
      },
      {
        preserveScroll: true,
        onSuccess: () => {
          toast(picture.isHero ? 'Photo d’accueil retirée' : 'Photo d’accueil choisie', {
            description: picture.title,
          })
        },
      }
    )
  }

  function closeDialog(state: boolean) {
    if (!state) {
      setDialogState(null)
      setTimeout(() => setCurrentRow(null), 300)
    }
  }

  return (
    <AppLayout
      breadcrumbs={[{ label: 'Tableau de bord', href: '/dashboard' }, { label: 'Photos' }]}
    >
      <Main className="flex flex-col gap-6 py-6">
        <Heading
          title="Galerie photos"
          description={`${total} photo${total !== 1 ? 's' : ''} au total`}
        >
          <Button onClick={() => setDialogState('create')}>
            <PlusIcon className="size-4" />
            Ajouter une photo
          </Button>
        </Heading>

        <FolderUpload />

        {/* Barre de recherche */}
        <div className="relative w-full max-w-sm">
          <SearchIcon className="absolute left-2.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
          <Input
            placeholder="Rechercher"
            aria-label="Rechercher une photo"
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            className="h-9 w-full pl-8"
          />
        </div>

        {pictures.data.length === 0 ? (
          <EmptyState onAdd={() => setDialogState('create')} hasSearch={search.length > 0} />
        ) : (
          <div className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {pictures.data.map((picture) => (
              <PictureCard
                key={picture.uuid}
                picture={picture}
                onEdit={() => openEdit(picture)}
                onDelete={() => openDelete(picture)}
                onToggleHero={() => toggleHero(picture)}
              />
            ))}
          </div>
        )}

        {/* Pagination */}
        {lastPage > 1 && (
          <div className="flex items-center justify-end gap-6 flex-wrap">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-muted-foreground">Photos par page</span>
              <Select value={String(perPage)} onValueChange={(v) => setPerPage(Number(v))}>
                <SelectTrigger className="h-8 w-[70px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent side="top">
                  {[10, 20, 30, 50].map((n) => (
                    <SelectItem key={n} value={String(n)}>
                      {n}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <span className="text-sm font-medium">
              Page {currentPage} sur {lastPage}
            </span>

            <div className="flex items-center gap-1">
              <Button
                variant="outline"
                size="icon"
                className="size-8"
                onClick={() => goToPage(1)}
                disabled={currentPage === 1}
              >
                <ChevronsLeftIcon className="size-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="size-8"
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage === 1}
              >
                <ChevronLeftIcon className="size-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="size-8"
                onClick={() => goToPage(currentPage + 1)}
                disabled={currentPage === lastPage}
              >
                <ChevronRightIcon className="size-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="size-8"
                onClick={() => goToPage(lastPage)}
                disabled={currentPage === lastPage}
              >
                <ChevronsRightIcon className="size-4" />
              </Button>
            </div>
          </div>
        )}
      </Main>

      {/* Dialogs */}
      <PictureActionDialog
        key="picture-create"
        open={dialogState === 'create'}
        onOpenChange={(state) => {
          if (!state) setDialogState(null)
        }}
      />

      {currentRow && (
        <>
          <PictureActionDialog
            key={`picture-edit-${currentRow.uuid}`}
            open={dialogState === 'edit'}
            onOpenChange={closeDialog}
            currentRow={currentRow}
          />

          <PictureDeleteDialog
            key={`picture-delete-${currentRow.uuid}`}
            open={dialogState === 'delete'}
            onOpenChange={closeDialog}
            currentRow={currentRow}
          />
        </>
      )}
    </AppLayout>
  )
}

function PictureCard({
  picture,
  onEdit,
  onDelete,
  onToggleHero,
}: {
  picture: Picture
  onEdit: () => void
  onDelete: () => void
  onToggleHero: () => void
}) {
  return (
    <article>
      <button
        type="button"
        onClick={onEdit}
        aria-label={`Modifier la photo : ${picture.title}`}
        className="relative block aspect-[4/3] w-full overflow-hidden rounded-xl bg-muted outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        {picture.fileUrl ? (
          <img
            src={picture.fileUrl}
            alt=""
            loading="lazy"
            className={cn('size-full object-cover', !picture.isActive && 'opacity-40')}
          />
        ) : (
          <span className="flex h-full items-center justify-center text-muted-foreground">
            <ImageIcon className="size-6" strokeWidth={1.5} />
          </span>
        )}
        {picture.isHero && (
          <span className="absolute bottom-2 left-2 flex h-7 items-center gap-2 rounded-md bg-primary px-2 text-xs font-medium text-primary-foreground">
            <HouseIcon className="size-4" strokeWidth={1.5} />
            Photo d’accueil
          </span>
        )}
      </button>

      <div className="mt-3 flex items-start justify-between gap-2">
        <div className="min-w-0 text-sm leading-5">
          <p className="truncate font-medium">{picture.title}</p>
          {picture.description && (
            <p className="line-clamp-2 text-muted-foreground">{picture.description}</p>
          )}
          <p className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
            <span
              className={cn(
                'size-2 rounded-full',
                picture.isActive ? 'bg-[#4d8b4a]' : 'bg-subtle/50'
              )}
            />
            {picture.isActive ? 'Visible' : 'Masquée'}
          </p>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" aria-label={`Actions pour ${picture.title}`}>
              <MoreHorizontalIcon className="size-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-auto">
            <DropdownMenuItem onClick={onToggleHero} className="gap-2 whitespace-nowrap">
              <HouseIcon className="size-4" />
              {picture.isHero ? 'Retirer de l’accueil' : 'Mettre en photo d’accueil'}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={onEdit} className="gap-2">
              <PencilIcon className="size-4" />
              Modifier
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={onDelete}
              className="gap-2 text-destructive focus:text-destructive"
            >
              <Trash2Icon className="size-4" />
              Supprimer
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </article>
  )
}

function EmptyState({ onAdd, hasSearch }: { onAdd: () => void; hasSearch: boolean }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-muted/30 px-6 py-20 text-center">
      <div className="mb-4 flex size-14 items-center justify-center rounded-full bg-muted">
        <ImageIcon className="size-6 text-muted-foreground" />
      </div>
      {hasSearch ? (
        <>
          <p className="mb-1 text-base font-semibold text-foreground">Aucun résultat</p>
          <p className="text-sm text-muted-foreground">
            Aucune photo ne correspond à votre recherche.
          </p>
        </>
      ) : (
        <>
          <p className="mb-1 text-base font-semibold text-foreground">Aucune photo</p>
          <p className="mb-5 text-sm text-muted-foreground">
            Commencez par ajouter vos premières réalisations.
          </p>
          <Button onClick={onAdd} className="gap-2">
            <PlusIcon className="size-4" />
            Ajouter une photo
          </Button>
        </>
      )}
    </div>
  )
}
