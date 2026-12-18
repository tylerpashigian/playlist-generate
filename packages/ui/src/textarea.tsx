import { cn } from './utils'
import { withoutStyleOverrides } from './ui-props'
import type { UIProps } from './ui-props'
import type * as React from 'react'

function Textarea({
  variant = 'default',
  ...props
}: UIProps<React.ComponentProps<'textarea'>> & {
  variant?: 'default' | 'grouped'
}) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        'flex field-sizing-content min-h-16 w-full rounded-md border border-input bg-transparent px-2.5 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40',
        variant === 'grouped' &&
          'flex-1 resize-none rounded-none border-0 bg-transparent py-2 shadow-none ring-0 focus-visible:ring-0 aria-invalid:ring-0 dark:bg-transparent',
      )}
      {...withoutStyleOverrides(props)}
    />
  )
}

export { Textarea }
