import { lazy } from 'react'

const ServicesPages = lazy(() => import('../../views/services'))

const ServicesRoutes = [
  {
    path: '/services',
    element: <ServicesPages />
  }
]

export default ServicesRoutes
