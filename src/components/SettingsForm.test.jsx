import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import SettingsForm from './SettingsForm'

describe('SettingsForm', () => {
  it('shows required field errors for empty submission', async () => {
    const user = userEvent.setup()
    render(<SettingsForm />)

    await user.click(screen.getByRole('button', { name: /save settings/i }))

    expect(screen.getByText(/^Full name is required\.$/i)).toBeInTheDocument()
    expect(screen.getByText(/^Email is required\.$/i)).toBeInTheDocument()
    expect(screen.getByText(/^Password is required\.$/i)).toBeInTheDocument()
    expect(screen.getByText(/^Confirm password is required\.$/i)).toBeInTheDocument()
  })

  it('shows invalid email error', async () => {
    const user = userEvent.setup()
    render(<SettingsForm />)

    await user.type(screen.getByLabelText(/full name/i), 'Jane Doe')
    await user.type(screen.getByLabelText(/email/i), 'invalid-email')
    await user.type(screen.getByLabelText(/^password$/i), 'password123')
    await user.type(screen.getByLabelText(/confirm password/i), 'password123')
    await user.click(screen.getByRole('button', { name: /save settings/i }))

    expect(screen.getByText(/please enter a valid email address/i)).toBeInTheDocument()
  })

  it('shows short name error', async () => {
    const user = userEvent.setup()
    render(<SettingsForm />)

    await user.type(screen.getByLabelText(/full name/i), 'J')
    await user.type(screen.getByLabelText(/email/i), 'jane@example.com')
    await user.type(screen.getByLabelText(/^password$/i), 'password123')
    await user.type(screen.getByLabelText(/confirm password/i), 'password123')
    await user.click(screen.getByRole('button', { name: /save settings/i }))

    expect(screen.getByText(/full name must contain at least 2 characters/i)).toBeInTheDocument()
  })

  it('shows short password error', async () => {
    const user = userEvent.setup()
    render(<SettingsForm />)

    await user.type(screen.getByLabelText(/full name/i), 'Jane Doe')
    await user.type(screen.getByLabelText(/email/i), 'jane@example.com')
    await user.type(screen.getByLabelText(/^password$/i), 'short')
    await user.type(screen.getByLabelText(/confirm password/i), 'short')
    await user.click(screen.getByRole('button', { name: /save settings/i }))

    expect(screen.getByText(/password must contain at least 8 characters/i)).toBeInTheDocument()
  })

  it('shows password mismatch error', async () => {
    const user = userEvent.setup()
    render(<SettingsForm />)

    await user.type(screen.getByLabelText(/full name/i), 'Jane Doe')
    await user.type(screen.getByLabelText(/email/i), 'jane@example.com')
    await user.type(screen.getByLabelText(/^password$/i), 'password123')
    await user.type(screen.getByLabelText(/confirm password/i), 'password456')
    await user.click(screen.getByRole('button', { name: /save settings/i }))

    expect(screen.getByText(/passwords do not match/i)).toBeInTheDocument()
  })

  it('submits valid form data and shows success message', async () => {
    const user = userEvent.setup()
    render(<SettingsForm />)

    await user.type(screen.getByLabelText(/full name/i), 'Jane Doe')
    await user.type(screen.getByLabelText(/email/i), 'jane@example.com')
    await user.type(screen.getByLabelText(/^password$/i), 'password123')
    await user.type(screen.getByLabelText(/confirm password/i), 'password123')
    await user.click(screen.getByRole('button', { name: /save settings/i }))

    await waitFor(() => {
      expect(screen.getByRole('status')).toHaveTextContent(/settings saved successfully/i)
    })
  })

  it('disables the save button while submitting and shows loading state', async () => {
    const user = userEvent.setup()
    render(<SettingsForm />)

    await user.type(screen.getByLabelText(/full name/i), 'Jane Doe')
    await user.type(screen.getByLabelText(/email/i), 'jane@example.com')
    await user.type(screen.getByLabelText(/^password$/i), 'password123')
    await user.type(screen.getByLabelText(/confirm password/i), 'password123')

    const submitButton = screen.getByRole('button', { name: /save settings/i })
    await user.click(submitButton)

    expect(screen.getByRole('button', { name: /saving/i })).toBeDisabled()
    await waitFor(() => {
      expect(screen.getByRole('status')).toHaveTextContent(/settings saved successfully/i)
    })
  })

  it('keeps values intact when validation fails', async () => {
    const user = userEvent.setup()
    render(<SettingsForm />)

    const fullNameInput = screen.getByLabelText(/full name/i)
    const emailInput = screen.getByLabelText(/email/i)
    const passwordInput = screen.getByLabelText(/^password$/i)
    const confirmPasswordInput = screen.getByLabelText(/confirm password/i)

    await user.type(fullNameInput, 'J')
    await user.type(emailInput, 'bad-email')
    await user.type(passwordInput, 'short')
    await user.type(confirmPasswordInput, 'wrong')
    await user.click(screen.getByRole('button', { name: /save settings/i }))

    expect(fullNameInput).toHaveValue('J')
    expect(emailInput).toHaveValue('bad-email')
    expect(passwordInput).toHaveValue('short')
    expect(confirmPasswordInput).toHaveValue('wrong')
  })
})
