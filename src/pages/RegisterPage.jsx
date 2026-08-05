import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axiosClient from '../api/axiosClient'
import LoadingSpinner from '../components/LoadingSpinner'

function RegisterPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setSuccess('')

    if (!email.trim() || !password.trim() || !confirmPassword.trim()) {
      setError('Please fill in every field.')
      return
    }

    if (password !== confirmPassword) {
      setError('Passwords must match.')
      return
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }

    setLoading(true)

    try {
      await axiosClient.post('/api/auth/register', {
        email: email.trim(),
        password: password.trim(),
      })

      setSuccess('Registration successful. Redirecting to login…')
      setTimeout(() => navigate('/login'), 1200)
    } catch (fetchError) {
      setError(fetchError.message || 'Registration failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-7 col-lg-6">
          <div className="card bg-dark text-light border-warning shadow-sm">
            <div className="card-body p-4">
              <h1 className="h3 mb-3">Register</h1>
              <p className="text-muted mb-4">Create a new account to save favorites, place orders, and access your profile.</p>

              {error && <div className="alert alert-danger">{error}</div>}
              {success && <div className="alert alert-success">{success}</div>}

              <form onSubmit={handleSubmit} noValidate>
                <div className="mb-3">
                  <label htmlFor="registerEmail" className="form-label">Email</label>
                  <input
                    id="registerEmail"
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    className="form-control"
                    placeholder="you@example.com"
                    required
                    disabled={loading}
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="registerPassword" className="form-label">Password</label>
                  <input
                    id="registerPassword"
                    type="password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    className="form-control"
                    placeholder="Minimum 6 characters"
                    required
                    disabled={loading}
                  />
                </div>

                <div className="mb-4">
                  <label htmlFor="registerConfirmPassword" className="form-label">Confirm Password</label>
                  <input
                    id="registerConfirmPassword"
                    type="password"
                    value={confirmPassword}
                    onChange={(event) => setConfirmPassword(event.target.value)}
                    className="form-control"
                    placeholder="Repeat your password"
                    required
                    disabled={loading}
                  />
                </div>

                <button className="btn btn-warning w-100" type="submit" disabled={loading}>
                  {loading ? 'Creating account…' : 'Create account'}
                </button>
              </form>

              {loading && <LoadingSpinner label="Creating your account…" />}
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default RegisterPage
