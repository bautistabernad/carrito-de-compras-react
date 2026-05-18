import React from 'react'
import { NavBarComponent } from './components/NavBarComponent'
import { Route, Routes, Navigate } from 'react-router-dom'
import { ProductsPage } from './pages/ProductsPage'
import { CartPage } from './pages/CartPage'
import { ProductProvider } from './context/ProductProvider'

export const CarritoApp = () => {
  return (
    <ProductProvider>
      <NavBarComponent />
      <div className="container">
        <Routes>
          <Route path="/" element={<ProductsPage />} />
          <Route path="/carrito" element={<CartPage />} />
          <Route path="/*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </ProductProvider>
  )
}