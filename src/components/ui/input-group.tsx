import { withoutStyleOverrides } from './ui-props'
import type { UIProps } from './ui-props'
import * as React from 'react'
import { cva } from 'class-variance-authority'
import type { VariantProps } from 'class-variance-authority'

import { Button as ButtonPrimitive } from '@base-ui/react/button'
import { cn } from '@/lib/utils'
import { buttonVariants } from './internal/button-variants'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'

function InputGroup({
  fullWidth = true,
  ...props
}: UIProps<React.ComponentProps<'div'>> & { fullWidth?: boolean }) {
  return (
    <div
      data-slot="input-group"
      role="group"
      data-width={fullWidth ? 'full' : 'auto'}
      className="group/input-group [&:has([data-slot=combobox-clear])_[data-slot=combobox-input-trigger]]:hidden [&_[data-slot=combobox-input-trigger][data-pressed]]:bg-transparent relative flex h-9 w-full data-[width=auto]:w-auto min-w-0 items-center rounded-md border border-input shadow-xs transition-[color,box-shadow] outline-none in-data-[slot=combobox-content]:focus-within:border-inherit in-data-[slot=combobox-content]:focus-within:ring-0 has-[[data-slot=input-group-control]:focus-visible]:border-ring has-[[data-slot=input-group-control]:focus-visible]:ring-3 has-[[data-slot=input-group-control]:focus-visible]:ring-ring/50 has-[[data-slot][aria-invalid=true]]:border-destructive has-[[data-slot][aria-invalid=true]]:ring-3 has-[[data-slot][aria-invalid=true]]:ring-destructive/20 has-[>[data-align=block-end]]:h-auto has-[>[data-align=block-end]]:flex-col has-[>[data-align=block-start]]:h-auto has-[>[data-align=block-start]]:flex-col has-[>textarea]:h-auto dark:bg-input/30 dark:has-[[data-slot][aria-invalid=true]]:ring-destructive/40 has-[>[data-align=block-end]]:[&>input]:pt-3 has-[>[data-align=block-start]]:[&>input]:pb-3 has-[>[data-align=inline-end]]:[&>input]:pr-1.5 has-[>[data-align=inline-start]]:[&>input]:pl-1.5"
      {...withoutStyleOverrides(props)}
    />
  )
}

const inputGroupAddonVariants = cva(
  "flex h-auto cursor-text items-center justify-center gap-2 py-1.5 text-sm font-medium text-muted-foreground select-none group-data-[disabled=true]/input-group:opacity-50 [&>kbd]:rounded-[calc(var(--radius)-5px)] [&>svg:not([class*='size-'])]:size-4",
  {
    variants: {
      align: {
        'inline-start':
          'order-first pl-2 has-[>button]:-ml-1 has-[>kbd]:ml-[-0.15rem]',
        'inline-end':
          'order-last pr-2 has-[>button]:-mr-1 has-[>kbd]:mr-[-0.15rem]',
        'block-start':
          'order-first w-full justify-start px-2.5 pt-2 group-has-[>input]/input-group:pt-2 [.border-b]:pb-2',
        'block-end':
          'order-last w-full justify-start px-2.5 pb-2 group-has-[>input]/input-group:pb-2 [.border-t]:pt-2',
      },
    },
    defaultVariants: {
      align: 'inline-start',
    },
  },
)

function InputGroupAddon({
  align = 'inline-start',
  ...props
}: UIProps<
  React.ComponentProps<'div'> & VariantProps<typeof inputGroupAddonVariants>
>) {
  return (
    <div
      role="group"
      data-slot="input-group-addon"
      data-align={align}
      className={inputGroupAddonVariants({ align })}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest('button')) {
          return
        }
        e.currentTarget.parentElement?.querySelector('input')?.focus()
      }}
      {...withoutStyleOverrides(props)}
    />
  )
}

const inputGroupButtonVariants = cva(
  'flex items-center gap-2 text-sm shadow-none',
  {
    variants: {
      size: {
        xs: "h-6 gap-1 rounded-[calc(var(--radius)-5px)] px-1.5 [&>svg:not([class*='size-'])]:size-3.5",
        sm: '',
        'icon-xs':
          'size-6 rounded-[calc(var(--radius)-5px)] p-0 has-[>svg]:p-0',
        'icon-sm': 'size-8 p-0 has-[>svg]:p-0',
      },
    },
    defaultVariants: {
      size: 'xs',
    },
  },
)

function InputGroupButton({
  type = 'button',
  variant = 'ghost',
  size = 'xs',
  ...props
}: UIProps<
  Omit<ButtonPrimitive.Props, 'nativeButton'> &
    Pick<VariantProps<typeof buttonVariants>, 'variant'> &
    VariantProps<typeof inputGroupButtonVariants> & {
      type?: 'button' | 'submit' | 'reset'
    }
>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      type={type}
      data-size={size}
      className={cn(
        buttonVariants({ variant }),
        inputGroupButtonVariants({ size }),
      )}
      {...withoutStyleOverrides(props)}
    />
  )
}

function InputGroupText(props: UIProps<React.ComponentProps<'span'>>) {
  return (
    <span
      className="flex items-center gap-2 text-sm text-muted-foreground [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4"
      {...withoutStyleOverrides(props)}
    />
  )
}

function InputGroupInput(props: UIProps<React.ComponentProps<'input'>>) {
  return (
    <Input
      data-slot="input-group-control"
      variant="grouped"
      {...withoutStyleOverrides(props)}
    />
  )
}

function InputGroupTextarea(props: UIProps<React.ComponentProps<'textarea'>>) {
  return (
    <Textarea
      data-slot="input-group-control"
      variant="grouped"
      {...withoutStyleOverrides(props)}
    />
  )
}

export {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupText,
  InputGroupInput,
  InputGroupTextarea,
}
