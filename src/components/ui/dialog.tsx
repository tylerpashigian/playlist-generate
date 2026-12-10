import { cn } from '@/lib/utils'
import { withoutStyleOverrides } from './ui-props'
import type { UIProps } from './ui-props'
import * as React from 'react'
import { Dialog as DialogPrimitive } from '@base-ui/react/dialog'
import { cva } from 'class-variance-authority'

import { Button } from '@/components/ui/button'
import { HugeiconsIcon } from '@hugeicons/react'
import { Cancel01Icon } from '@hugeicons/core-free-icons'

import type { VariantProps } from 'class-variance-authority'

const dialogContentVariants = cva(
  'fixed top-1/2 left-1/2 z-50 grid w-full max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 gap-6 rounded-xl bg-popover p-6 text-sm text-popover-foreground ring-1 ring-foreground/10 duration-100 outline-none data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95',
  {
    variants: {
      size: {
        sm: 'sm:max-w-sm',
        default: 'sm:max-w-md',
        lg: 'sm:max-w-2xl',
        xl: 'sm:max-w-6xl',
      },
    },
    defaultVariants: {
      size: 'default',
    },
  },
)

function Dialog(props: UIProps<DialogPrimitive.Root.Props>) {
  return (
    <DialogPrimitive.Root
      data-slot="dialog"
      {...withoutStyleOverrides(props)}
    />
  )
}

function DialogTrigger(props: UIProps<DialogPrimitive.Trigger.Props>) {
  return (
    <DialogPrimitive.Trigger
      data-slot="dialog-trigger"
      {...withoutStyleOverrides(props)}
    />
  )
}

function DialogPortal(props: UIProps<DialogPrimitive.Portal.Props>) {
  return (
    <DialogPrimitive.Portal
      data-slot="dialog-portal"
      {...withoutStyleOverrides(props)}
    />
  )
}

function DialogClose({
  variant,
  size,
  ...props
}: UIProps<DialogPrimitive.Close.Props> &
  Pick<React.ComponentProps<typeof Button>, 'variant' | 'size'>) {
  return (
    <DialogPrimitive.Close
      {...withoutStyleOverrides(props)}
      data-slot="dialog-close"
      render={<Button variant={variant} size={size} />}
    />
  )
}

function DialogOverlay(props: UIProps<DialogPrimitive.Backdrop.Props>) {
  return (
    <DialogPrimitive.Backdrop
      data-slot="dialog-overlay"
      className="fixed inset-0 isolate z-50 bg-black/10 duration-100 supports-backdrop-filter:backdrop-blur-xs data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0"
      {...withoutStyleOverrides(props)}
    />
  )
}

function DialogContent({
  children,
  showCloseButton = true,
  size = 'default',
  layout = 'default',
  ...props
}: UIProps<
  DialogPrimitive.Popup.Props & {
    showCloseButton?: boolean
    layout?: 'default' | 'scrollable'
  } & VariantProps<typeof dialogContentVariants>
>) {
  return (
    <DialogPortal>
      <DialogOverlay />
      <DialogPrimitive.Popup
        data-slot="dialog-content"
        className={cn(
          dialogContentVariants({ size }),
          layout === 'scrollable' &&
            'flex h-[calc(100dvh-2rem)] max-h-170 flex-col gap-0 overflow-hidden p-0 xl:max-h-208',
        )}
        {...withoutStyleOverrides(props)}
      >
        {children}
        {showCloseButton && (
          <div className="absolute top-4 right-4">
            <DialogClose variant="ghost" size="icon-sm" aria-label="Close">
              <HugeiconsIcon icon={Cancel01Icon} strokeWidth={2} />
            </DialogClose>
          </div>
        )}
      </DialogPrimitive.Popup>
    </DialogPortal>
  )
}

function DialogHeader(props: UIProps<React.ComponentProps<'div'>>) {
  return (
    <div
      data-slot="dialog-header"
      className="flex flex-col gap-2"
      {...withoutStyleOverrides(props)}
    />
  )
}

function DialogFooter({
  showCloseButton = false,
  children,
  ...props
}: UIProps<
  React.ComponentProps<'div'> & {
    showCloseButton?: boolean
  }
>) {
  return (
    <div
      data-slot="dialog-footer"
      className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end"
      {...withoutStyleOverrides(props)}
    >
      {children}
      {showCloseButton && (
        <DialogPrimitive.Close render={<Button variant="outline" />}>
          Close
        </DialogPrimitive.Close>
      )}
    </div>
  )
}

function DialogTitle(props: UIProps<DialogPrimitive.Title.Props>) {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className="type-heading-4 font-heading"
      {...withoutStyleOverrides(props)}
    />
  )
}

function DialogDescription(props: UIProps<DialogPrimitive.Description.Props>) {
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      className="text-sm text-muted-foreground *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground"
      {...withoutStyleOverrides(props)}
    />
  )
}

export {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
}
