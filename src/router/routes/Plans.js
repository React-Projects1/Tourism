import { lazy } from 'react'

const PlansPages = lazy(() => import('../../views/plans'))

const PlansRoutes = [
  {
    path: '/Plans',
    element: <PlansPages />
  }
]

export default PlansRoutes
