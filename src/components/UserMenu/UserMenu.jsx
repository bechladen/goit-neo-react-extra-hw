import { useDispatch, useSelector } from 'react-redux'

import { logout } from '../../redux/auth/operations'
import { selectUser } from '../../redux/auth/selectors'

import css from './UserMenu.module.css'

export default function UserMenu() {
  const dispatch = useDispatch()
  const user = useSelector(selectUser)

  return (
    <div className={css.wrapper}>
      <p className={css.text}>{user.email}</p>
      <button className={css.btn} type="button" onClick={() => dispatch(logout())}>
        Logout
      </button>
    </div>
  )
}

