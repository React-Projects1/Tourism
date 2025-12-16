import { lazy } from 'react'

const NotificationsPages = lazy(() => import('../../views/notifications'))

const NotificationsRoutes = [
  {
    path: '/notifications',
    element: <NotificationsPages />
  }
]

export default NotificationsRoutes
