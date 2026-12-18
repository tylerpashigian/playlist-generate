// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { Button, ButtonLink } from './button'

afterEach(cleanup)

describe('Button and ButtonLink', () => {
  it('keeps native button and link semantics without forwarding styling overrides', () => {
    const onClick = vi.fn()
    // Simulate an untyped consumer. Typed consumers get an error on each key.
    const overrides = JSON.parse(
      '{"className":"override","style":{"color":"red"},"render":"div","asChild":true,"class":"override","color":"red","width":50,"height":50,"rows":3,"cols":4,"dangerouslySetInnerHTML":{"__html":"override"}}',
    )
    render(
      <>
        <Button {...overrides} type="submit" disabled onClick={onClick}>
          Submit
        </Button>
        <ButtonLink {...overrides} href="/app" variant="outline">
          Open app
        </ButtonLink>
      </>,
    )
    const button = screen.getByRole('button', { name: 'Submit' })
    const link = screen.getByRole('link', { name: 'Open app' })

    expect(button.getAttribute('type')).toBe('submit')
    fireEvent.click(button)
    expect(onClick).not.toHaveBeenCalled()
    expect(link.getAttribute('href')).toBe('/app')
    for (const element of [button, link]) {
      expect(element.classList.contains('override')).toBe(false)
      expect(element.hasAttribute('style')).toBe(false)
      for (const key of [
        'asChild',
        'render',
        'color',
        'width',
        'height',
        'rows',
        'cols',
      ]) {
        expect(element.hasAttribute(key)).toBe(false)
      }
    }
  })
})
