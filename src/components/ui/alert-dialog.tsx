import { withoutStyleOverrides } from './ui-props'
import type { UIProps } from './ui-props'
import * as React from 'react'
import { AlertDialog as AlertDialogPrimitive } from '@base-ui/react/alert-dialog'

import { Button } from '@/components/ui/button'

function AlertDialog(props: UIProps<AlertDialogPrimitive.Root.Props>) {
  return (
    <AlertDialogPrimitive.Root
      data-slot="alert-dialog"
      {...withoutStyleOverrides(props)}
    />
  )
}

function AlertDialogTrigger({
  variant,
  size,
  ...props
}: UIProps<AlertDialogPrimitive.Trigger.Props> &
  Pick<React.ComponentProps<typeof Button>, 'variant' | 'size'>) {
  return (
    <AlertDialogPrimitive.Trigger
      {...withoutStyleOverrides(props)}
      data-slot="alert-dialog-trigger"
      render={<Button variant={variant} size={size} />}
    />
  )
}

function AlertDialogPortal(props: UIProps<AlertDialogPrimitive.Portal.Props>) {
  return (
    <AlertDialogPrimitive.Portal
      data-slot="alert-dialog-portal"
      {...withoutStyleOverrides(props)}
    />
  )
}

function AlertDialogOverlay(
  props: UIProps<AlertDialogPrimitive.Backdrop.Props>,
) {
  return (
    <AlertDialogPrimitive.Backdrop
      data-slot="alert-dialog-overlay"
      className="fixed inset-0 isolate z-50 bg-black/10 duration-100 supports-backdrop-filter:backdrop-blur-xs data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0"
      {...withoutStyleOverrides(props)}
    />
  )
}

function AlertDialogContent({
  size = 'default',
  ...props
}: UIProps<
  AlertDialogPrimitive.Popup.Props & {
    size?: 'default' | 'sm'
  }
>) {
  return (
    <AlertDialogPortal>
      <AlertDialogOverlay />
      <AlertDialogPrimitive.Popup
        data-slot="alert-dialog-content"
        data-size={size}
        className="group/alert-dialog-content fixed top-1/2 left-1/2 z-50 grid w-full -translate-x-1/2 -translate-y-1/2 gap-6 rounded-xl bg-popover p-6 text-popover-foreground ring-1 ring-foreground/10 duration-100 outline-none data-[size=default]:max-w-xs data-[size=sm]:max-w-xs data-[size=default]:sm:max-w-lg data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95"
        {...withoutStyleOverrides(props)}
      />
    </AlertDialogPortal>
  )
}

function AlertDialogHeader(props: UIProps<React.ComponentProps<'div'>>) {
  return (
    <div
      data-slot="alert-dialog-header"
      className="grid grid-rows-[auto_1fr] place-items-center gap-1.5 text-center has-data-[slot=alert-dialog-media]:grid-rows-[auto_auto_1fr] has-data-[slot=alert-dialog-media]:gap-x-6 sm:group-data-[size=default]/alert-dialog-content:place-items-start sm:group-data-[size=default]/alert-dialog-content:text-left sm:group-data-[size=default]/alert-dialog-content:has-data-[slot=alert-dialog-media]:grid-rows-[auto_1fr]"
      {...withoutStyleOverrides(props)}
    />
  )
}

function AlertDialogFooter(props: UIProps<React.ComponentProps<'div'>>) {
  return (
    <div
      data-slot="alert-dialog-footer"
      className="flex flex-col-reverse gap-2 group-data-[size=sm]/alert-dialog-content:grid group-data-[size=sm]/alert-dialog-content:grid-cols-2 sm:flex-row sm:justify-end"
      {...withoutStyleOverrides(props)}
    />
  )
}

function AlertDialogMedia(props: UIProps<React.ComponentProps<'div'>>) {
  return (
    <div
      data-slot="alert-dialog-media"
      className="mb-2 inline-flex size-16 items-center justify-center rounded-md bg-muted sm:group-data-[size=default]/alert-dialog-content:row-span-2 *:[svg:not([class*='size-'])]:size-8"
      {...withoutStyleOverrides(props)}
    />
  )
}

function AlertDialogTitle(
  props: UIProps<React.ComponentProps<typeof AlertDialogPrimitive.Title>>,
) {
  return (
    <AlertDialogPrimitive.Title
      data-slot="alert-dialog-title"
      className="font-heading text-lg font-medium sm:group-data-[size=default]/alert-dialog-content:group-has-data-[slot=alert-dialog-media]/alert-dialog-content:col-start-2"
      {...withoutStyleOverrides(props)}
    />
  )
}

function AlertDialogDescription(
  props: UIProps<React.ComponentProps<typeof AlertDialogPrimitive.Description>>,
) {
  return (
    <AlertDialogPrimitive.Description
      data-slot="alert-dialog-description"
      className="text-sm text-balance text-muted-foreground md:text-pretty *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground"
      {...withoutStyleOverrides(props)}
    />
  )
}

function AlertDialogAction(
  props: UIProps<React.ComponentProps<typeof Button>>,
) {
  return (
    <Button
      data-slot="alert-dialog-action"

      {...withoutStyleOverrides(props)}
    />
  )
}

function AlertDialogCancel({
  variant = 'outline',
  size = 'default',
  ...props
}: UIProps<
  AlertDialogPrimitive.Close.Props &
    Pick<React.ComponentProps<typeof Button>, 'variant' | 'size'>
>) {
  return (
    <AlertDialogPrimitive.Close
      data-slot="alert-dialog-cancel"

      render={<Button variant={variant} size={size} />}
      {...withoutStyleOverrides(props)}
    />
  )
}

export {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogOverlay,
  AlertDialogPortal,
  AlertDialogTitle,
  AlertDialogTrigger,
}
