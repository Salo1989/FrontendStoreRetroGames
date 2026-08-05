import { useAuth } from '../contexts/AuthContext'

function ProfilePage() {
  const auth = useAuth()

  return (
    <main className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card bg-dark border-warning text-light p-4">
            <h1 className="h4 mb-3">Profile</h1>
            <p className="text-muted mb-4">Account information stored from your session and JWT.</p>

            <div className="mb-3">
              <strong>Email</strong>
              <p className="mb-0">{auth.email || 'Unknown'}</p>
            </div>

            <div className="mb-3">
              <strong>Role</strong>
              <p className="mb-0">{auth.role || 'USER'}</p>
            </div>

            <div>
              <strong>Status</strong>
              <p className="mb-0">{auth.isAuthenticated ? 'Logged in' : 'Logged out'}</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default ProfilePage
