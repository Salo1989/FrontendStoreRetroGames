import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { useCart } from '../../contexts/CartContext'
import './Navbar.css'

function Navbar() {
  const auth = useAuth()
  const cart = useCart()
  const navigate = useNavigate()

  const handleLogout = () => {
    auth.logout()
    navigate('/login')
  }

  return (
    <nav className="navbar navbar-expand-lg retro-navbar py-3">
      <div className="container">
        <Link to="/" className="navbar-brand fw-bold text-decoration-none text-light">
          Retro Game Store
        </Link>

        <button
          className="navbar-toggler btn btn-outline-warning"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarMain"
          aria-controls="navbarMain"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          Menu
        </button>

        <div className="collapse navbar-collapse" id="navbarMain">
          <ul className="navbar-nav ms-auto align-items-center gap-2">
            <li className="nav-item">
              <Link to="/" className="nav-link text-light">
                Home
              </Link>
            </li>
            {!auth.isAuthenticated ? (
              <>
                <li className="nav-item">
                  <Link to="/login" className="nav-link text-light">
                    Login
                  </Link>
                </li>
                <li className="nav-item">
                  <Link to="/register" className="nav-link text-light">
                    Register
                  </Link>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <Link to="/favorites" className="nav-link text-light">
                    Favorites
                  </Link>
                </li>
                <li className="nav-item">
                  <Link to="/orders" className="nav-link text-light">
                    Orders
                  </Link>
                </li>
                <li className="nav-item">
                  <Link to="/profile" className="nav-link text-light">
                    Profile
                  </Link>
                </li>
                <li className="nav-item">
                  <button className="btn btn-outline-warning btn-sm" type="button" onClick={handleLogout}>
                    Logout
                  </button>
                </li>
              </>
            )}
            <li className="nav-item">
              <Link to="/cart" className="btn btn-warning position-relative">
                Cart
                <span className="badge bg-dark text-warning ms-2">{cart.cartCount}</span>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
