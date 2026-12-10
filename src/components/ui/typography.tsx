import type * as React from 'react'
import { cn } from '@/lib/utils'
import { withoutStyleOverrides } from './ui-props'
import type { UIProps } from './ui-props'

const textSizeClasses = {
  xs: 'text-xs',
  sm: 'text-sm',
  md: 'text-base',
  lg: 'text-lg',
} as const

const textWeightClasses = {
  regular: 'font-regular',
  medium: 'font-medium',
  semibold: 'font-semibold',
} as const

const textToneClasses = {
  inherit: undefined,
  default: 'text-foreground',
  muted: 'text-muted-foreground',
  danger: 'text-destructive',
  success: 'text-green-700',
  review: 'text-review',
  inverse: 'text-background/60',
  'inverse-muted': 'text-background/55',
  'inverse-subtle': 'text-background/45',
} as const

interface BaseTextProps {
  size?: keyof typeof textSizeClasses
  weight?: keyof typeof textWeightClasses
  tone?: keyof typeof textToneClasses
  variant?: 'default' | 'label' | 'eyebrow'
  wrap?: 'default' | 'balance' | 'truncate'
}

export type TextProps = BaseTextProps &
  (
    | (UIProps<React.ComponentPropsWithoutRef<'p'>> & { as?: 'p' })
    | (UIProps<React.ComponentPropsWithoutRef<'span'>> & { as: 'span' })
    | (UIProps<React.ComponentPropsWithoutRef<'div'>> & { as: 'div' })
  )

export function Text({
  as,
  size = 'md',
  weight = 'regular',
  tone = 'inherit',
  variant = 'default',
  wrap = 'default',
  ...elementProps
}: TextProps) {
  const className = cn(
    textSizeClasses[size],
    textWeightClasses[weight],
    textToneClasses[tone],
    variant !== 'default' && 'uppercase',
    variant === 'eyebrow' && 'tracking-[0.08em]',
    wrap === 'balance' && 'text-balance',
    wrap === 'truncate' && 'truncate',
  )

  const Element = as ?? 'p'
  return (
    <Element {...withoutStyleOverrides(elementProps)} className={className} />
  )
}

type HeadingProps = UIProps<React.ComponentProps<'h1'>> & {
  wrap?: BaseTextProps['wrap']
  tone?: BaseTextProps['tone']
}

export function Heading1({ wrap, tone = 'inherit', ...props }: HeadingProps) {
  return (
    <h1
      {...withoutStyleOverrides(props)}
      className={cn(
        'type-heading-1',
        textToneClasses[tone],
        wrap === 'balance' && 'text-balance',
        wrap === 'truncate' && 'truncate',
      )}
    />
  )
}

export function Heading2({ wrap, tone = 'inherit', ...props }: HeadingProps) {
  return (
    <h2
      {...withoutStyleOverrides(props)}
      className={cn(
        'type-heading-2',
        textToneClasses[tone],
        wrap === 'balance' && 'text-balance',
        wrap === 'truncate' && 'truncate',
      )}
    />
  )
}

export function Heading3({ wrap, tone = 'inherit', ...props }: HeadingProps) {
  return (
    <h3
      {...withoutStyleOverrides(props)}
      className={cn(
        'type-heading-3',
        textToneClasses[tone],
        wrap === 'balance' && 'text-balance',
        wrap === 'truncate' && 'truncate',
      )}
    />
  )
}

export function Heading4({
  wrap,
  tone = 'inherit',
  size = 'md',
  ...props
}: HeadingProps & { size?: 'md' | 'lg' }) {
  return (
    <h4
      {...withoutStyleOverrides(props)}
      className={cn(
        size === 'lg' ? 'type-heading-3' : 'type-heading-4',
        textToneClasses[tone],
        wrap === 'balance' && 'text-balance',
        wrap === 'truncate' && 'truncate',
      )}
    />
  )
}
