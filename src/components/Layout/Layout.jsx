import { Outlet } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'

import AppBar from '../AppBar/AppBar'

import css from './Layout.module.css'

export default function Layout() {
  return (
    <div className={css.wrapper}>
      <AppBar />
      <main className={css.main}>
        <Outlet />
      </main>
      <Toaster position="top-right" />
    </div>
  )
}

