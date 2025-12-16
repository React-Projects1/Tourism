import { lazy } from 'react'

const CustomerServicePages = lazy(() => import('../../views/customerService'))

const CustomerServiceRoutes = [
  {
    path: '/customer-service',
    element: <CustomerServicePages />
  }
]

export default CustomerServiceRoutes
