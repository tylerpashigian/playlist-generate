import { Button as ButtonPrimitive } from '@base-ui/react/button'
import type { ComponentProps } from 'react'
import type { VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'
import { buttonVariants } from './internal/button-variants'
import { withoutStyleOverrides } from './ui-props'
import type { UIProps } from './ui-props'

type ButtonAppearance = VariantProps<typeof buttonVariants> & {
  fullWidth?: boolean
  shape?: 'default' | 'round'
  wrap?: boolean
}

export type ButtonProps = UIProps<Omit<ButtonPrimitive.Props, 'nativeButton'>> &
  ButtonAppearance

type ButtonLinkProps = UIProps<ComponentProps<'a'>> & ButtonAppearance

function buttonClassName({
  variant = 'default',
  size = 'default',
  fullWidth,
  shape = 'default',
  wrap,
}: ButtonAppearance) {
  return cn(
    buttonVariants({ variant, size }),
    fullWidth && 'w-full',
    shape === 'round' && 'rounded-full',
    wrap && 'h-auto min-h-9 py-1 whitespace-normal',
  )
}

export function Button({
  variant,
  size,
  fullWidth,
  shape,
  wrap,
  ...props
}: ButtonProps) {
  return (
    <ButtonPrimitive
      data-slot="button"
      {...withoutStyleOverrides(props)}
      className={buttonClassName({ variant, size, fullWidth, shape, wrap })}
    />
  )
}

export function ButtonLink({
  variant,
  size,
  fullWidth,
  shape,
  wrap,
  ...props
}: ButtonLinkProps) {
  return (
    <a
      {...withoutStyleOverrides(props)}
      data-slot="button"
      className={buttonClassName({ variant, size, fullWidth, shape, wrap })}
    />
  )
}
