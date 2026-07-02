import './Navbar.css'

// Navbar exposes the main inventory action and the cart toggle.
function Navbar({ onAddClick, cartCount, onCartClick }) {
  return (
    <nav className="navbar navbar-expand-lg retro-navbar">
      <div className="container">
        <span className="navbar-brand fw-bold">Retro Game Store</span>
        <div className="d-flex align-items-center gap-2">
          <button
            className="cart-image-button"
            type="button"
            onClick={onCartClick}
            aria-label={`Open cart with ${cartCount} items`}
          >
            {/* Decorative image is hidden from screen readers; the button has the label. */}
            <img src="/images/cart-icon.svg" alt="" className="cart-image" />
            <span className="cart-count-badge">{cartCount}</span>
          </button>
          <button className="btn btn-warning fw-bold" type="button" onClick={onAddClick}>
            Add Product
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
