# Design system component props

Use the component's named props for appearance. Start with `variant` and `size`. Use a semantic prop when it describes a separate choice, such as `tone` for text or `layout` for a scrollable dialog. Keep accessible names, IDs, events, refs, and native form props on the component they describe.

Use the surrounding app markup for margins, grid placement, widths, and responsive visibility. A skeleton fills its wrapper, so the wrapper defines the dimensions of the content being represented. Use the component's `fullWidth` prop where available to fill a form field or action area.

```tsx
<div className="mt-4">
  <Button variant="outline" size="sm">
    Save draft
  </Button>
</div>
```

Public UI components reject `className`, `style`, `render`, `asChild`, `class`, `color`, `cols`, `rows`, `height`, `width`, and `dangerouslySetInnerHTML`. Keep styling and Base UI composition inside the design system. Use `Button` for actions, `ButtonLink` for native links, and the app's `RouterButton` adapter for typed TanStack navigation. Use the provided trigger and close components for overlays so they can manage focus and state.

When a new use case needs a different appearance, look for a reusable variant. Keep product-specific decoration and placement in app markup.
