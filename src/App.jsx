import { useState } from 'react'
import './App.css'

const initialForm = {
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
}

const validateField = (name, value, values) => {
  switch (name) {
    case 'name':
      if (!value.trim()) return 'Name is required.'
      if (value.trim().length < 2) return 'Name must be at least 2 characters.'
      return ''

    case 'email':
      if (!value.trim()) return 'Email is required.'
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Enter a valid email address.'
      return ''

    case 'password':
      if (!value) return 'Password is required.'
      if (value.length < 8) return 'Password must be at least 8 characters.'
      return ''

    case 'confirmPassword':
      if (!value) return 'Please confirm your password.'
      if (value !== values.password) return 'Passwords do not match.'
      return ''

    default:
      return ''
  }
}

function App() {
  const [formData, setFormData] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((current) => ({
      ...current,
      [name]: value,
    }))

    setErrors((current) => ({
      ...current,
      [name]: validateField(name, value, { ...formData, [name]: value }),
    }))
  }

  const handleBlur = (event) => {
    const { name, value } = event.target
    setErrors((current) => ({
      ...current,
      [name]: validateField(name, value, formData),
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const nextErrors = {}
    Object.entries(formData).forEach(([key, value]) => {
      const error = validateField(key, value, formData)
      if (error) nextErrors[key] = error
    })

    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(false)
      return
    }

    setSubmitted(true)
  }

  return (
    <main className="app-shell">
      <section className="settings-card" aria-labelledby="settings-title">
        <div className="card-header">
          <div>
            <p className="eyebrow">Account</p>
            <h1 id="settings-title">User settings</h1>
          </div>
          <span className="status-badge">Profile</span>
        </div>

        <form className="settings-form" onSubmit={handleSubmit} noValidate>
          <div className="field-group">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Jane Doe"
              aria-invalid={Boolean(errors.name)}
            />
            {errors.name && <small className="error-text">{errors.name}</small>}
          </div>

          <div className="field-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="jane@example.com"
              aria-invalid={Boolean(errors.email)}
            />
            {errors.email && <small className="error-text">{errors.email}</small>}
          </div>

          <div className="field-row">
            <div className="field-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Enter password"
                aria-invalid={Boolean(errors.password)}
              />
              {errors.password && <small className="error-text">{errors.password}</small>}
            </div>

            <div className="field-group">
              <label htmlFor="confirmPassword">Confirm password</label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                value={formData.confirmPassword}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Re-enter password"
                aria-invalid={Boolean(errors.confirmPassword)}
              />
              {errors.confirmPassword && (
                <small className="error-text">{errors.confirmPassword}</small>
              )}
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="secondary-button" onClick={() => {
              setFormData(initialForm)
              setErrors({})
              setSubmitted(false)
            }}>
              Cancel
            </button>
            <button type="submit" className="primary-button">
              Save changes
            </button>
          </div>

          {submitted && (
            <p className="success-message" aria-live="polite">
              Changes saved successfully.
            </p>
          )}
        </form>
      </section>
    </main>
  )
}

export default App
