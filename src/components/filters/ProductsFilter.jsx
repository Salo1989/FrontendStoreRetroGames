import './ProductsFilter.css'

// Filter options match the product categories and price ranges used on HomePage.
const categories = ['All', 'Consoles', 'Games', 'Controllers', 'Accessories']
const priceRanges = ['All', 'Free', '1 - 50', '50 - 200', 'Above 200']

// Controlled selects send filter changes back to the parent page.
function ProductsFilter({
  categoryFilter,
  priceFilter,
  onCategoryChange,
  onPriceChange,
}) {
  return (
    <section className="filters-box mb-4">
      <div className="row g-3">
        <div className="col-md-6">
          <label className="form-label" htmlFor="categoryFilter">
            Filter by category
          </label>
          <select
            className="form-select"
            id="categoryFilter"
            value={categoryFilter}
            onChange={(event) => onCategoryChange(event.target.value)}
          >
            {/* Render each category as a selectable option. */}
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div className="col-md-6">
          <label className="form-label" htmlFor="priceFilter">
            Filter by price
          </label>
          <select
            className="form-select"
            id="priceFilter"
            value={priceFilter}
            onChange={(event) => onPriceChange(event.target.value)}
          >
            {/* Render each price range as a selectable option. */}
            {priceRanges.map((range) => (
              <option key={range} value={range}>
                {range}
              </option>
            ))}
          </select>
        </div>
      </div>
    </section>
  )
}

export default ProductsFilter
