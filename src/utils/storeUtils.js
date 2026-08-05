export const normalizeProduct = (product = {}, fallbackId = 'product') => {
  const nestedProduct = product.product || product.item || {}
  const source = { ...nestedProduct, ...product }

  return {
    ...source,
    id: source.id || source.productId || nestedProduct.id || fallbackId,
    name: source.name || source.productName || source.title || nestedProduct.name || 'Retro product',
    category: source.category || nestedProduct.category || 'Accessories',
    price: Number(source.price ?? source.unitPrice ?? source.amount ?? nestedProduct.price ?? 0),
    stock: Number(
      source.stock ??
        source.stockQuantity ??
        source.quantityInStock ??
        source.inventory ??
        nestedProduct.stock ??
        0,
    ),
    image:
      source.image ||
      source.imageUrl ||
      source.imagePath ||
      nestedProduct.image ||
      nestedProduct.imageUrl ||
      '/images/placeholder.png',
    imageCredit: source.imageCredit || nestedProduct.imageCredit || 'Placeholder image',
  }
}

export const normalizeProducts = (payload, fallbackPrefix = 'product') => {
  const list = Array.isArray(payload)
    ? payload
    : payload?.content || payload?.products || payload?.items || payload?.data || []

  return Array.isArray(list)
    ? list.map((item, index) => normalizeProduct(item, `${fallbackPrefix}-${index}`))
    : []
}

export const getOrderItems = (order = {}) =>
  order.items || order.orderItems || order.lines || order.orderLines || []

export const getOrderTotal = (order = {}) => {
  const items = getOrderItems(order)
  const itemsTotal = items.reduce((sum, item) => {
    const product = item.product || {}
    const price = Number(item.price ?? item.unitPrice ?? product.price ?? 0)
    const quantity = Number(item.quantity ?? 0)
    return sum + price * quantity
  }, 0)

  return Number(order.total ?? order.totalAmount ?? order.amount ?? itemsTotal)
}

export const formatOrderDate = (order = {}) => {
  const rawDate = order.createdAt || order.date || order.orderDate || order.timestamp
  const date = rawDate ? new Date(rawDate) : null

  return date && !Number.isNaN(date.getTime()) ? date.toLocaleString() : 'Not available'
}
