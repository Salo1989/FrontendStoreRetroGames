import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const CartContext = createContext(null)

const getSavedCart = () => {
  const saved = localStorage.getItem('cartItems')

  if (!saved) {
    return []
  }

  try {
    return JSON.parse(saved)
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(getSavedCart)
  const [message, setMessage] = useState(null)

  useEffect(() => {
    localStorage.setItem('cartItems', JSON.stringify(cartItems))
  }, [cartItems])

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + Number(item.quantity || 0), 0),
    [cartItems],
  )

  const cartTotal = useMemo(
    () =>
      cartItems.reduce((sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 0), 0),
    [cartItems],
  )

  const addItem = (product) => {
    const stock = Number(product.stock ?? 0)

    if (stock === 0) {
      setMessage('Cannot add an out of stock item to the cart.')
      return false
    }

    setCartItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.id === product.id)

      if (existingItem) {
        if (existingItem.quantity >= stock) {
          setMessage('You cannot add more than the available stock.')
          return currentItems
        }

        return currentItems.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        )
      }

      return [...currentItems, { ...product, quantity: 1 }]
    })

    setMessage(`${product.name || product.productName || 'Item'} added to cart.`)
    return true
  }

  const increaseQuantity = (product) => {
    const stock = Number(product.stock ?? 0)

    setCartItems((currentItems) =>
      currentItems.map((item) => {
        if (item.id !== product.id) {
          return item
        }

        if (item.quantity >= stock) {
          setMessage('Quantity cannot exceed stock.')
          return item
        }

        return { ...item, quantity: item.quantity + 1 }
      }),
    )
  }

  const decreaseQuantity = (product) => {
    setCartItems((currentItems) =>
      currentItems
        .map((item) => {
          if (item.id !== product.id) {
            return item
          }

          return { ...item, quantity: item.quantity - 1 }
        })
        .filter((item) => item.quantity > 0),
    )
  }

  const removeItem = (product) => {
    setCartItems((currentItems) => currentItems.filter((item) => item.id !== product.id))
  }

  const clearCart = () => {
    setCartItems([])
    setMessage('Cart cleared.')
  }

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        cartTotal,
        message,
        setMessage,
        addItem,
        increaseQuantity,
        decreaseQuantity,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  return useContext(CartContext)
}
