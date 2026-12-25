interface HeadingProps extends React.PropsWithChildren {
  title: string
  description?: string
}

export default function Heading({ title, description, children }: HeadingProps) {
  return (
    <>
      <div className="mb-2 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-3xl font-medium leading-tight tracking-[-0.01em]">{title}</h2>
          {description && <p className="mt-1 text-muted-foreground">{description}</p>}
        </div>
        {children}
      </div>
    </>
  )
}
