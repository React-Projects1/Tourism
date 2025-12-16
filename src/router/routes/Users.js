import { lazy } from 'react'


const AdminProfile = lazy(() => import('../../views/auth/profile'))

const UsersRoutes = [

  {
    path: '/admins/profile',
    element: <AdminProfile />
  }
]

export default UsersRoutes
