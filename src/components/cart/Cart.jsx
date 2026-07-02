import './Cart.css'

function Cart({ cartItems, onRemoveItem, onClearCart, onCheckout }) {
  // Sum every line item so the cart can display one order total.
  const totalPrice = cartItems.reduce((total, item) => {
    return total + Number(item.price || 0) * item.quantity
  }, 0)

  return (
    <section className="cart-box mt-4">
      <h2 className="h4 mb-3">Shopping Cart</h2>

      {cartItems.length === 0 ? (
        <div className="alert alert-secondary mb-0">Your cart is empty.</div>
      ) : (
        <>
          {/* Product rows show each quantity and subtotal for quick review. */}
          <div className="table-responsive">
            <table className="table table-dark table-striped align-middle mb-3">
              <thead>
                <tr>
                  <th scope="col">Product</th>
                  <th scope="col">Price</th>
                  <th scope="col">Qty</th>
                  <th scope="col">Subtotal</th>
                  <th scope="col">
                    <span className="visually-hidden">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {cartItems.map((item) => {
                  // Support both frontend and backend product naming conventions.
                  const productName = item.name || item.productName || 'Retro product'
                  const price = Number(item.price || 0)
                  const subtotal = price * item.quantity

                  return (
                    <tr key={item.id || productName}>
                      <td>{productName}</td>
                      <td>${price.toFixed(2)}</td>
                      <td>{item.quantity}</td>
                      <td>${subtotal.toFixed(2)}</td>
                      <td className="text-end">
                        <button
                          className="btn btn-sm btn-outline-warning"
                          type="button"
                          onClick={() => onRemoveItem(item)}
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

          {/* Cart actions let the user abandon or complete the mock order. */}
          <div className="d-flex flex-column gap-2">
            <p className="cart-total mb-0">Total: ${totalPrice.toFixed(2)}</p>
            <div className="d-flex flex-wrap gap-2">
              <button className="btn btn-outline-light" type="button" onClick={onClearCart}>
                Clear Cart
              </button>
              <button className="btn btn-success fw-bold" type="button" onClick={onCheckout}>
                Checkout
              </button>
            </div>
          </div>
        </>
      )}
    </section>
  )
}

export default Cart
