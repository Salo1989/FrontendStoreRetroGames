import { useNavigate } from 'react-router-dom'
import { useCart } from '../contexts/CartContext'
import LoadingSpinner from '../components/LoadingSpinner'

function CartPage() {
  const navigate = useNavigate()
  const { cartItems, cartTotal, cartCount, increaseQuantity, decreaseQuantity, removeItem, clearCart } = useCart()

  return (
    <main className="container py-5">
      <div className="mb-4 d-flex flex-column flex-md-row align-items-start justify-content-between gap-3">
        <div>
          <h1 className="display-6 text-light">Your Cart</h1>
          <p className="text-muted mb-0">Review your items before checkout.</p>
        </div>
        <div className="text-end">
          <p className="mb-1 text-warning">Items in cart: {cartCount}</p>
          <p className="mb-0">Total: ${cartTotal.toFixed(2)}</p>
        </div>
      </div>

      {cartItems.length === 0 ? (
        <div className="alert alert-secondary">Your cart is empty. Add products from the store to begin checkout.</div>
      ) : (
        <div className="card bg-dark border-warning mb-4">
          <div className="card-body">
            <div className="table-responsive">
              <table className="table table-dark table-striped align-middle mb-3">
                <thead>
                  <tr>
                    <th scope="col">Product</th>
                    <th scope="col">Price</th>
                    <th scope="col">Qty</th>
                    <th scope="col">Subtotal</th>
                    <th scope="col" className="text-end">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {cartItems.map((item) => {
                    const price = Number(item.price || 0)
                    const subtotal = price * item.quantity

                    return (
                      <tr key={item.id || item.name}>
                        <td>{item.name || item.productName}</td>
                        <td>${price.toFixed(2)}</td>
                        <td>
                          <div className="d-flex align-items-center gap-2">
                            <button
                              type="button"
                              className="btn btn-sm btn-outline-warning"
                              onClick={() => decreaseQuantity(item)}
                              aria-label={`Decrease quantity for ${item.name || item.productName}`}
                            >
                              −
                            </button>
                            <span>{item.quantity}</span>
                            <button
                              type="button"
                              className="btn btn-sm btn-outline-warning"
                              onClick={() => increaseQuantity(item)}
                              aria-label={`Increase quantity for ${item.name || item.productName}`}
                            >
                              +
                            </button>
                          </div>
                        </td>
                        <td>${subtotal.toFixed(2)}</td>
                        <td className="text-end">
                          <button
                            className="btn btn-sm btn-outline-light"
                            type="button"
                            onClick={() => removeItem(item)}
                          >
                            Remove
                          </button>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>

            <div className="d-flex flex-column flex-md-row justify-content-between gap-2">
              <button className="btn btn-outline-light" type="button" onClick={clearCart}>
                Clear cart
              </button>
              <button className="btn btn-warning" type="button" onClick={() => navigate('/checkout')}>
                Continue to checkout
              </button>
            </div>
          </div>
        </div>
      )}

      <LoadingSpinner label="Cart ready" />
    </main>
  )
}

export default CartPage
