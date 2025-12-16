import { lazy } from 'react'

const BookingPages = lazy(() => import('../../views/booking'))

const BookingRoutes = [
  {
    path: '/booking',
    element: <BookingPages />
  }
]

export default BookingRoutes
