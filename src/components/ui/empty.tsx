import { withoutStyleOverrides } from './ui-props'
import type { UIProps } from './ui-props'
import { cva } from 'class-variance-authority'
import type { VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'

function Empty({
  variant = 'default',
  ...props
}: UIProps<React.ComponentProps<'div'>> & { variant?: 'default' | 'card' }) {
  return (
    <div
      data-slot="empty"
      className={cn(
        'flex w-full min-w-0 flex-1 flex-col items-center justify-center gap-4 rounded-lg p-12 text-center text-balance',
        variant === 'card'
          ? 'border border-border bg-card text-card-foreground'
          : 'border-dashed',
      )}
      {...withoutStyleOverrides(props)}
    />
  )
}

function EmptyHeader(props: UIProps<React.ComponentProps<'div'>>) {
  return (
    <div
      data-slot="empty-header"
      className="flex max-w-sm flex-col items-center gap-2"
      {...withoutStyleOverrides(props)}
    />
  )
}

const emptyMediaVariants = cva(
  'mb-2 flex shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        default: 'bg-transparent',
        icon: "flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted text-foreground [&_svg:not([class*='size-'])]:size-6",
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

function EmptyMedia({
  variant = 'default',
  ...props
}: UIProps<
  React.ComponentProps<'div'> & VariantProps<typeof emptyMediaVariants>
>) {
  return (
    <div
      data-slot="empty-icon"
      data-variant={variant}
      className={cn(emptyMediaVariants({ variant }))}
      {...withoutStyleOverrides(props)}
    />
  )
}

function EmptyTitle(props: UIProps<React.ComponentProps<'div'>>) {
  return (
    <div
      data-slot="empty-title"
      className="font-heading text-lg font-medium tracking-tight"
      {...withoutStyleOverrides(props)}
    />
  )
}

function EmptyDescription(props: UIProps<React.ComponentProps<'p'>>) {
  return (
    <div
      data-slot="empty-description"
      className="text-sm/relaxed text-muted-foreground [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary"
      {...withoutStyleOverrides(props)}
    />
  )
}

function EmptyContent({
  layout = 'stack',
  ...props
}: UIProps<React.ComponentProps<'div'>> & { layout?: 'stack' | 'row' }) {
  return (
    <div
      data-slot="empty-content"
      className={cn(
        'flex w-full max-w-sm min-w-0 items-center text-sm text-balance',
        layout === 'row' ? 'justify-center gap-3' : 'flex-col gap-4',
      )}
      {...withoutStyleOverrides(props)}
    />
  )
}

export {
  Empty,
  EmptyHeader,
  EmptyTitle,
  EmptyDescription,
  EmptyContent,
  EmptyMedia,
}
