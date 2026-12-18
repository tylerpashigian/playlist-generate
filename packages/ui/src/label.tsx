import { withoutStyleOverrides } from './ui-props'
import type { UIProps } from './ui-props'
import type * as React from 'react'

function Label(props: UIProps<React.ComponentProps<'label'>>) {
  return (
    <label
      data-slot="label"
      className="flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50"
      {...withoutStyleOverrides(props)}
    />
  )
}

export { Label }
