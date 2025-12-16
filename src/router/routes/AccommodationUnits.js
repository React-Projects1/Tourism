import { lazy } from 'react'

const AccommodationUnitsPages = lazy(() => import('../../views/accommodationUnits'))

const AccommodationUnitsRoutes = [
  {
    path: '/accommodationUnits',
    element: <AccommodationUnitsPages />
  }
]

export default AccommodationUnitsRoutes
