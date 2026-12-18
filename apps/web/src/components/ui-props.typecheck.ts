import type { ComponentProps } from 'react'
import type { RouterButton } from './router-button'
import type { Button, ButtonLink } from '@encore/ui/button'
import type { Combobox, ComboboxInput } from '@encore/ui/combobox'
import type { DialogContent } from '@encore/ui/dialog'
import type { Input } from '@encore/ui/input'
import type { Toaster } from '@encore/ui/sonner'
import type { Text } from '@encore/ui/typography'

type OverrideProps =
  | 'asChild'
  | 'class'
  | 'color'
  | 'cols'
  | 'dangerouslySetInnerHTML'
  | 'height'
  | 'rows'
  | 'width'
  | 'className'
  | 'style'
  | 'render'
type RejectsOverrides<TProps> = OverrideProps extends keyof TProps
  ? Exclude<TProps[OverrideProps], undefined> extends never
    ? true
    : false
  : false
type Assert<TPass extends true> = TPass

export type UIPropContracts = [
  Assert<RejectsOverrides<ComponentProps<typeof Button>>>,
  Assert<RejectsOverrides<ComponentProps<typeof ButtonLink>>>,
  Assert<RejectsOverrides<ComponentProps<typeof RouterButton>>>,
  Assert<RejectsOverrides<ComponentProps<typeof Combobox>>>,
  Assert<RejectsOverrides<ComponentProps<typeof ComboboxInput>>>,
  Assert<RejectsOverrides<ComponentProps<typeof DialogContent>>>,
  Assert<RejectsOverrides<ComponentProps<typeof Input>>>,
  Assert<RejectsOverrides<ComponentProps<typeof Toaster>>>,
  Assert<RejectsOverrides<ComponentProps<typeof Text>>>,
]
