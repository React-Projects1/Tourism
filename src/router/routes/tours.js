import { lazy } from 'react'

const ToursPages = lazy(() => import('../../views/tours'))

const ToursRoutes = [
  {
    path: '/tours',
    element: <ToursPages />
  }
]

export default ToursRoutes
