// ** React Imports
import { Navigate } from 'react-router-dom'
import { useContext, Suspense } from 'react'

// ** Context Imports
import { AbilityContext } from '@src/utility/context/Can'

// ** Spinner Import
import Spinner from '../spinner/Loading-spinner'

const PrivateRoute = ({ children, route }) => {
  // ** Hooks & Vars
  const ability = useContext(AbilityContext)
  
  const user = {
    role_name: 'user'
  }

  if (route) {
    const action = route?.meta?.action || 'read'
    const resource = route?.meta?.resource || null
    const restrictedRoute = route?.meta?.restricted || false

    if (!user) {
      return <Navigate to='/login' />
    }

    if (restrictedRoute && user.role_name !== 'user') {
      return <Navigate to='/' />
    }
 
    if (!ability.can(action, resource)) {
      return <Navigate to='/misc/not-authorized' replace />
    }
  }

  return <Suspense fallback={<Spinner className='content-loader' />}>{children}</Suspense>
}

export default PrivateRoute
