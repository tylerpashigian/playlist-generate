import {
  Alert02Icon,
  CheckmarkCircle02Icon,
  InformationCircleIcon,
  Loading03Icon,
  MultiplicationSignCircleIcon,
} from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { Toaster as Sonner } from 'sonner'

import type { ToasterProps } from 'sonner'
import type { UIProps } from './ui-props'

type ToasterConfig = Pick<
  ToasterProps,
  | 'position'
  | 'closeButton'
  | 'richColors'
  | 'duration'
  | 'visibleToasts'
  | 'containerAriaLabel'
>

function Toaster({
  position,
  closeButton,
  richColors,
  duration,
  visibleToasts,
  containerAriaLabel,
}: UIProps<ToasterConfig> & {
  icons?: never
  toastOptions?: never
}) {
  return (
    <Sonner
      theme="system"
      icons={{
        success: (
          <HugeiconsIcon icon={CheckmarkCircle02Icon} className="size-5" />
        ),
        info: <HugeiconsIcon icon={InformationCircleIcon} className="size-5" />,
        warning: <HugeiconsIcon icon={Alert02Icon} className="size-5" />,
        error: (
          <HugeiconsIcon
            icon={MultiplicationSignCircleIcon}
            className="size-5"
          />
        ),
        loading: (
          <HugeiconsIcon icon={Loading03Icon} className="size-5 animate-spin" />
        ),
      }}
      position={position}
      closeButton={closeButton}
      richColors={richColors}
      duration={duration}
      visibleToasts={visibleToasts}
      containerAriaLabel={containerAriaLabel}
    />
  )
}

export { Toaster }
