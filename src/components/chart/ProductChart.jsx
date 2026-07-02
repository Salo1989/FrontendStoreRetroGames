import './ProductChart.css'

// Fixed category order keeps the chart consistent even when a category has no products.
const categories = ['Consoles', 'Games', 'Controllers', 'Accessories']

function ProductChart({ products }) {
  // Count products in each category for the sidebar bar chart.
  const counts = categories.map((category) => {
    return {
      category,
      total: products.filter((product) => product.category === category).length,
    }
  })

  // Avoid division by zero when all categories are empty.
  const highestTotal = Math.max(...counts.map((item) => item.total), 1)

  return (
    <section className="chart-box">
      <h2 className="h4 mb-3">Products by Category</h2>

      {counts.map((item) => (
        <div className="chart-row" key={item.category}>
          <div className="d-flex justify-content-between mb-1">
            <span>{item.category}</span>
            <strong>{item.total}</strong>
          </div>
          <div className="progress">
            <div
              className="progress-bar"
              // Width is relative to the largest category, not the full inventory.
              style={{ width: `${(item.total / highestTotal) * 100}%` }}
            />
          </div>
        </div>
      ))}
    </section>
  )
}

export default ProductChart
