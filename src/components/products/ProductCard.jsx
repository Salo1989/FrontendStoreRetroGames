import './ProductCard.css'

// Fallback image keeps cards from breaking when a product image is missing.
const placeholderImage = '/images/placeholder.png'

function ProductCard({ product, onAddToCart }) {
  // Normalize display values without changing the original product object.
  const productName = product.name || product.productName || 'Retro product'
  const productPrice = Number(product.price || 0)
  const imageCredit = product.imageCredit || 'Placeholder image'

  return (
    <article className="card product-card h-100">
      <div className="product-image-wrap">
        {/* Add your own image files in public/images using these same placeholder names. */}
        <img
          src={product.image || placeholderImage}
          alt={productName}
          className="card-img-top product-image"
          loading="lazy"
          onError={(event) => {
            // Replace broken external image URLs with the local placeholder once.
            event.currentTarget.onerror = null
            event.currentTarget.src = placeholderImage
          }}
        />
        <p className="image-credit mb-0">{imageCredit}</p>
      </div>
      <div className="card-body">
        <span className="badge text-bg-info mb-2">{product.category}</span>
        <h3 className="h5 card-title">{productName}</h3>
        <p className="product-price mb-0">${productPrice.toFixed(2)}</p>
        <button
          className="btn btn-warning fw-bold w-100 mt-3"
          type="button"
          // Send the full product back so the cart can keep all display fields.
          onClick={() => onAddToCart(product)}
        >
          Add to Cart
        </button>
      </div>
    </article>
  )
}

export default ProductCard
