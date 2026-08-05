import ProductCard from './ProductCard'
import './ProductsList.css'

// Render filtered products as responsive Bootstrap columns.
function ProductsList({
  products,
  onAddToCart,
  onToggleFavorite,
  favoriteIds = [],
  onViewDetails,
}) {
  if (products.length === 0) {
    // Give immediate feedback when filters hide every product.
    return <div className="alert alert-warning">No products found.</div>
  }

  return (
    <div className="row g-3 products-list">
      {/* ProductCard owns the individual card layout and cart button. */}
      {products.map((product) => (
        <div className="col-sm-6 col-xl-4" key={product.id || product.name}>
          <ProductCard
            product={product}
            onAddToCart={onAddToCart}
            onToggleFavorite={onToggleFavorite}
            isFavorite={favoriteIds.includes(product.id)}
            onViewDetails={onViewDetails}
          />
        </div>
      ))}
    </div>
  )
}

export default ProductsList
