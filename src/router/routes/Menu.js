import { lazy } from 'react'

const MenuPages = lazy(() => import('../../views/menu'))

const MenuRoutes = [
  {
    path: '/menu',
    element: <MenuPages />
  }
]

export default MenuRoutes
