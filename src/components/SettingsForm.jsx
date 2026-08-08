import { useState } from 'react'

const initialValues = {
  fullName: '',
  email: '',
  password: '',
  confirmPassword: '',
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateField(name, value, values) {
  switch (name) {
    case 'fullName':
      if (!value.trim()) return 'Full name is required.'
      if (value.trim().length < 2) return 'Full name must contain at least 2 characters.'
      return ''

    case 'email':
      if (!value.trim()) return 'Email is required.'
      if (!emailPattern.test(value)) return 'Please enter a valid email address.'
      return ''

    case 'password':
      if (!value) return 'Password is required.'
      if (value.length < 8) return 'Password must contain at least 8 characters.'
      return ''

    case 'confirmPassword':
      if (!value) return 'Confirm password is required.'
      if (value !== values.password) return 'Passwords do not match.'
      return ''

    default:
      return ''
  }
}

function SettingsForm() {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    const nextValues = { ...values, [name]: value }

    setValues(nextValues)
    setErrors((currentErrors) => ({
      ...currentErrors,
      [name]: validateField(name, value, nextValues),
    }))

    if (name === 'password' && values.confirmPassword) {
      setErrors((currentErrors) => ({
        ...currentErrors,
        confirmPassword: validateField('confirmPassword', values.confirmPassword, nextValues),
      }))
    }
  }

  const validateForm = () => {
    const nextErrors = {}

    Object.keys(initialValues).forEach((field) => {
      const error = validateField(field, values[field], values)
      if (error) {
        nextErrors[field] = error
      }
    })

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (!validateForm()) {
      setIsSuccess(false)
      return
    }

    setIsSubmitting(true)
    setIsSuccess(false)

    await new Promise((resolve) => setTimeout(resolve, 900))

    setIsSubmitting(false)
    setIsSuccess(true)
  }

  const handleReset = () => {
    setValues(initialValues)
    setErrors({})
    setIsSuccess(false)
  }

  return (
    <section className="settings-panel" aria-labelledby="settings-title">
      <div className="settings-header">
        <p className="settings-kicker">Account</p>
        <h1 id="settings-title">User settings</h1>
      </div>

      <form className="settings-form" onSubmit={handleSubmit} noValidate>
        <div className="field-group">
          <label htmlFor="fullName">Full Name</label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            value={values.fullName}
            onChange={handleChange}
            aria-invalid={Boolean(errors.fullName)}
            aria-required="true"
            aria-describedby={errors.fullName ? 'fullName-error' : undefined}
            placeholder="Jane Doe"
          />
          {errors.fullName && (
            <p id="fullName-error" className="error-message" role="alert">
              {errors.fullName}
            </p>
          )}
        </div>

        <div className="field-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={handleChange}
            aria-invalid={Boolean(errors.email)}
            aria-required="true"
            aria-describedby={errors.email ? 'email-error' : undefined}
            placeholder="jane@example.com"
          />
          {errors.email && (
            <p id="email-error" className="error-message" role="alert">
              {errors.email}
            </p>
          )}
        </div>

        <div className="field-group">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="new-password"
            required
            value={values.password}
            onChange={handleChange}
            aria-invalid={Boolean(errors.password)}
            aria-required="true"
            aria-describedby={errors.password ? 'password-error' : undefined}
            placeholder="At least 8 characters"
          />
          {errors.password && (
            <p id="password-error" className="error-message" role="alert">
              {errors.password}
            </p>
          )}
        </div>

        <div className="field-group">
          <label htmlFor="confirmPassword">Confirm Password</label>
          <input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            autoComplete="new-password"
            required
            value={values.confirmPassword}
            onChange={handleChange}
            aria-invalid={Boolean(errors.confirmPassword)}
            aria-required="true"
            aria-describedby={errors.confirmPassword ? 'confirmPassword-error' : undefined}
            placeholder="Re-enter your password"
          />
          {errors.confirmPassword && (
            <p id="confirmPassword-error" className="error-message" role="alert">
              {errors.confirmPassword}
            </p>
          )}
        </div>

        <div className="form-actions">
          <button type="button" className="secondary-button" onClick={handleReset}>
            Reset
          </button>
          <button type="submit" className="primary-button" disabled={isSubmitting}>
            {isSubmitting ? 'Saving...' : 'Save Settings'}
          </button>
        </div>

        {isSuccess && (
          <p className="success-message" role="status" aria-live="polite">
            Settings saved successfully.
          </p>
        )}
      </form>
    </section>
  )
}

export default SettingsForm
