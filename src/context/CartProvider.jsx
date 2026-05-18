import { useReducer } from 'react'
import { CartContext } from './CartContext'

const initialState = []

const cartReducer = (state = initialState, action = {}) => {
  switch (action.type) {
    case '[Cart] Add Product': {
      const productExists = state.find(product => product.id === action.payload.id)

      if (productExists) {
        return state.map(product =>
          product.id === action.payload.id
            ? { ...product, quantity: product.quantity + 1 }
            : product
        )
      }

      return [...state, { ...action.payload, quantity: 1 }]
    }

    case '[Cart] Remove Product':
      return state.filter(product => product.id !== action.payload)

    case '[Cart] Increment Quantity':
      return state.map(product =>
        product.id === action.payload
          ? { ...product, quantity: product.quantity + 1 }
          : product
      )

    case '[Cart] Decrement Quantity':
      return state.map(product =>
        product.id === action.payload && product.quantity > 1
          ? { ...product, quantity: product.quantity - 1 }
          : product
      )

    default:
      return state
  }
}

export const CartProvider = ({ children }) => {
  const [shoppingList, dispatch] = useReducer(cartReducer, initialState)

  const addProduct = (product) => {
    dispatch({
      type: '[Cart] Add Product',
      payload: product
    })
  }

  const removeProduct = (id) => {
    dispatch({
      type: '[Cart] Remove Product',
      payload: id
    })
  }

  const incrementQuantity = (id) => {
    dispatch({
      type: '[Cart] Increment Quantity',
      payload: id
    })
  }

  const decrementQuantity = (id) => {
    dispatch({
      type: '[Cart] Decrement Quantity',
      payload: id
    })
  }

  return (
    <CartContext.Provider
      value={{
        shoppingList,
        addProduct,
        removeProduct,
        incrementQuantity,
        decrementQuantity
      }}
    >
      {children}
    </CartContext.Provider>
  )
}