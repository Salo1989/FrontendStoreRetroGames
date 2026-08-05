import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import axiosClient from '../api/axiosClient'
import { useAuth } from '../contexts/AuthContext'
import LoadingSpinner from '../components/LoadingSpinner'

function LoginPage() {
  const auth = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from?.pathname || '/'

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setSuccess('')

    if (!email.trim() || !password.trim()) {
      setError('Please enter both email and password.')
      return
    }

    setLoading(true)

    try {
      const response = await axiosClient.post('/api/auth/login', {
        email: email.trim(),
        password: password.trim(),
      })

      const token = response.data?.token || response.data?.accessToken || response.data?.jwt
      const role = response.data?.role || response.data?.roles?.[0] || null

      if (!token) {
        throw new Error('Login did not return an authentication token.')
      }

      auth.login({ token, email: email.trim(), role })
      setSuccess('Logged in successfully.')
      navigate(from, { replace: true })
    } catch (fetchError) {
      setError(fetchError.message || 'Login failed. Please check your credentials.')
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
              <h1 className="h3 mb-3">Login</h1>
              <p className="text-muted mb-4">Enter your account details to access favorites, orders, and checkout.</p>

              {error && <div className="alert alert-danger">{error}</div>}
              {success && <div className="alert alert-success">{success}</div>}

              <form onSubmit={handleSubmit} noValidate>
                <div className="mb-3">
                  <label htmlFor="loginEmail" className="form-label">Email</label>
                  <input
                    id="loginEmail"
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    className="form-control"
                    placeholder="you@example.com"
                    required
                    disabled={loading}
                  />
                </div>

                <div className="mb-4">
                  <label htmlFor="loginPassword" className="form-label">Password</label>
                  <input
                    id="loginPassword"
                    type="password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    className="form-control"
                    placeholder="••••••••"
                    required
                    disabled={loading}
                  />
                </div>

                <button className="btn btn-warning w-100" type="submit" disabled={loading}>
                  {loading ? 'Signing in…' : 'Sign in'}
                </button>
              </form>

              {loading && <LoadingSpinner label="Signing in…" />}
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default LoginPage
