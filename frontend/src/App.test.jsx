// @vitest-environment jsdom

import { describe, expect, it, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import App from './App'
import { useAuth } from './context/useAuth'

vi.mock('./context/useAuth', () => ({
  useAuth: vi.fn(),
}))

describe('site navigation', () => {
  it('navigates to each public page and shows a single register link', async () => {
    const user = userEvent.setup()
    useAuth.mockReturnValue({ user: null, logout: vi.fn(), authError: '' })
    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>,
    )

    const navigation = screen.getByRole('navigation', { name: 'Main navigation' })
    expect(within(navigation).getAllByRole('link', { name: 'Register' })).toHaveLength(1)

    await user.click(within(navigation).getByRole('link', { name: 'Home' }))
    expect(screen.getByRole('heading', { name: /Buy & SellScrap Materials/ })).toBeTruthy()

    await user.click(within(navigation).getByRole('link', { name: 'Scrap materials' }))
    expect(screen.getByRole('heading', { name: 'Smart Scrap Shop Management System' })).toBeTruthy()

    await user.click(within(navigation).getByRole('link', { name: 'About us' }))
    expect(screen.getByRole('heading', { name: /Waste less/ })).toBeTruthy()

    await user.click(within(navigation).getByRole('link', { name: 'Contact' }))
    expect(screen.getByRole('heading', { name: /How can we help/ })).toBeTruthy()

    await user.click(within(navigation).getByRole('link', { name: 'Register' }))
    expect(screen.getByRole('heading', { name: /Create your account/ })).toBeTruthy()
  })
})
