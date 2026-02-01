import { useSelector } from 'react-redux'
import { Navigate } from 'react-router-dom'

import { selectIsLoggedIn, selectIsRefreshing } from '../../redux/auth/selectors'

export default function RestrictedRoute({ component, redirectTo = '/contacts' }) {
  const isLoggedIn = useSelector(selectIsLoggedIn)
  const isRefreshing = useSelector(selectIsRefreshing)

  if (isRefreshing) {
    return null
  }

  return isLoggedIn ? <Navigate to={redirectTo} replace /> : component
}

