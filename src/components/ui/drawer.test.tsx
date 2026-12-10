// @vitest-environment jsdom

import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerTitle,
  DrawerTrigger,
} from './drawer'

afterEach(cleanup)

it('opens and closes the drawer through the styled trigger and close controls', async () => {
  render(
    <Drawer>
      <DrawerTrigger variant="outline">Open account</DrawerTrigger>
      <DrawerContent>
        <DrawerTitle>Account</DrawerTitle>
        <DrawerClose variant="ghost">Close account</DrawerClose>
      </DrawerContent>
    </Drawer>,
  )

  const trigger = screen.getByRole('button', { name: 'Open account' })
  fireEvent.click(trigger)
  expect(await screen.findByRole('dialog', { name: 'Account' })).toBeTruthy()
  expect(trigger.getAttribute('aria-expanded')).toBe('true')

  fireEvent.click(screen.getByRole('button', { name: 'Close account' }))
  await waitFor(() =>
    expect(trigger.getAttribute('aria-expanded')).toBe('false'),
  )
})
