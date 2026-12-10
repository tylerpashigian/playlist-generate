type StyleOverrides = {
  className?: never
  style?: never
  render?: never
}

// The optional never keys also reject overrides passed through typed spreads.
export type UIProps<TProps> = TProps extends unknown
  ? Omit<TProps, keyof StyleOverrides> & StyleOverrides
  : never

export function withoutStyleOverrides<TProps extends StyleOverrides>({
  className: _className,
  style: _style,
  render: _render,
  ...props
}: TProps) {
  return props
}
