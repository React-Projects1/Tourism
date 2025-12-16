import { lazy } from 'react'

const ProductsPages = lazy(() => import('../../views/products'))

const ProductsRoutes = [
  {
    path: '/products',
    element: <ProductsPages />
  }
]

export default ProductsRoutes
