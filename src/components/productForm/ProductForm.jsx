import { useState } from 'react'
import './ProductForm.css'

// Product form categories match the storefront filters and chart.
const categories = ['Consoles', 'Games', 'Controllers', 'Accessories']

function ProductForm({ onAddProduct, onCancel }) {
  // Local form state keeps inputs controlled and tracks validation/submission status.
  const [productName, setProductName] = useState('')
  const [category, setCategory] = useState('')
  const [price, setPrice] = useState('')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  // Validate form values before asking the parent page to save the product.
  const handleSubmit = async (event) => {
    event.preventDefault()

    const trimmedName = productName.trim()
    const numericPrice = Number(price)

    if (!trimmedName || !category || price === '') {
      // All fields are required because the product card depends on each value.
      setError('Please fill in every field before adding a product.')
      return
    }

    if (Number.isNaN(numericPrice) || numericPrice < 0) {
      // Prices can be free, but they cannot be blank, text, or negative.
      setError('Please enter a valid price of 0 or higher.')
      return
    }

    setError('')
    setSaving(true)

    try {
      // Parent handles backend persistence and any cross-page UI updates.
      await onAddProduct({
        name: trimmedName,
        category,
        price: numericPrice,
      })

      setProductName('')
      setCategory('')
      setPrice('')
    } catch (error) {
      setError(error.message || 'Could not save product.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <section className="product-form-box mb-4">
      <h2 className="h4 mb-3">Add Inventory Product</h2>

      {error && <div className="alert alert-danger">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="row g-3">
          <div className="col-md-5">
            <label className="form-label" htmlFor="productName">
              Product name
            </label>
            <input
              className="form-control"
              id="productName"
              type="text"
              value={productName}
              onChange={(event) => setProductName(event.target.value)}
              placeholder="Nintendo 64"
              disabled={saving}
            />
          </div>

          <div className="col-md-4">
            <label className="form-label" htmlFor="category">
              Category
            </label>
            <select
              className="form-select"
              id="category"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              disabled={saving}
            >
              {/* Let users pick only categories supported by the rest of the UI. */}
              <option value="">Choose category</option>
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="col-md-3">
            <label className="form-label" htmlFor="price">
              Price
            </label>
            <input
              className="form-control"
              id="price"
              type="number"
              min="0"
              step="0.01"
              value={price}
              onChange={(event) => setPrice(event.target.value)}
              placeholder="99.99"
              disabled={saving}
            />
          </div>
        </div>

        <div className="d-flex gap-2 mt-3">
          <button className="btn btn-warning fw-bold" type="submit" disabled={saving}>
            {saving ? 'Saving...' : 'Add Product'}
          </button>
          <button className="btn btn-outline-light" type="button" onClick={onCancel} disabled={saving}>
            Cancel
          </button>
        </div>
      </form>
    </section>
  )
}

export default ProductForm
