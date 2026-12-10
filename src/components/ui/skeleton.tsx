import { withoutStyleOverrides } from './ui-props'
import type { UIProps } from './ui-props'

function Skeleton(props: UIProps<React.ComponentProps<'div'>>) {
  return (
    <div
      data-slot="skeleton"
      className="size-full animate-pulse rounded-md bg-muted"
      {...withoutStyleOverrides(props)}
    />
  )
}

export { Skeleton }
