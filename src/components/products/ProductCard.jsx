import { useNavigate } from 'react-router-dom'
import './ProductCard.css'

const placeholderImage = '/images/placeholder.png'

function ProductCard({ product, onAddToCart, onToggleFavorite, isFavorite, onViewDetails }) {
  const navigate = useNavigate()
  const productName = product.name || product.productName || 'Retro product'
  const productPrice = Number(product.price || 0)
  const stock = Number(product.stock ?? product.quantity ?? 0)
  const imageCredit = product.imageCredit || 'Placeholder image'
  const outOfStock = stock === 0

  const handleViewDetails = () => {
    if (onViewDetails) {
      onViewDetails(product)
    } else {
      navigate(`/products/${product.id}`)
    }
  }

  return (
    <article className="card product-card h-100">
      <div className="product-image-wrap">
        <img
          src={product.image || placeholderImage}
          alt={productName}
          className="card-img-top product-image"
          loading="lazy"
          onError={(event) => {
            event.currentTarget.onerror = null
            event.currentTarget.src = placeholderImage
          }}
        />
        <p className="image-credit mb-0">{imageCredit}</p>
      </div>
      <div className="card-body d-flex flex-column">
        <div className="mb-2">
          <span className="badge text-bg-info me-2">{product.category}</span>
          {outOfStock && <span className="badge text-bg-danger">Out of Stock</span>}
        </div>
        <h3 className="h5 card-title">{productName}</h3>
        <p className="product-price mb-1">${productPrice.toFixed(2)}</p>
        <p className="text-muted small mb-3">Stock: {stock}</p>

        <div className="mt-auto d-grid gap-2">
          <button
            className="btn btn-warning fw-bold"
            type="button"
            onClick={() => onAddToCart(product)}
            disabled={outOfStock}
          >
            {outOfStock ? 'Out of Stock' : 'Add to Cart'}
          </button>
          {onToggleFavorite && (
            <button
              className={`btn ${isFavorite ? 'btn-outline-danger' : 'btn-outline-warning'}`}
              type="button"
              onClick={() => onToggleFavorite(product)}
            >
              {isFavorite ? 'Remove Favorite' : 'Add Favorite'}
            </button>
          )}
          <button className="btn btn-outline-light" type="button" onClick={handleViewDetails}>
            View Details
          </button>
        </div>
      </div>
    </article>
  )
}

export default ProductCard
