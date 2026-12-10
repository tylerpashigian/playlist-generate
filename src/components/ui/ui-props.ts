type StyleOverrides = {
  asChild?: never
  class?: never
  color?: never
  cols?: never
  dangerouslySetInnerHTML?: never
  height?: never
  rows?: never
  width?: never
  className?: never
  style?: never
  render?: never
}

// The optional never keys also reject overrides passed through typed spreads.
export type UIProps<TProps> = TProps extends unknown
  ? Omit<TProps, keyof StyleOverrides> & StyleOverrides
  : never

export function withoutStyleOverrides<TProps extends StyleOverrides>({
  asChild: _asChild,
  class: _class,
  color: _color,
  cols: _cols,
  dangerouslySetInnerHTML: _dangerouslySetInnerHTML,
  height: _height,
  rows: _rows,
  width: _width,
  className: _className,
  style: _style,
  render: _render,
  ...props
}: TProps) {
  return props
}
