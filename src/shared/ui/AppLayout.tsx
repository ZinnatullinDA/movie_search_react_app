import { NavLink, Outlet } from 'react-router-dom'
import { ROUTES } from '@/shared/config/routes'
import styles from './AppLayout.module.css'

export function AppLayout() {
  return (
    <div className={styles['app-layout']}>
      <header className={styles['app-layout__topbar']}>
        <div>
          <p className={styles['app-layout__eyebrow']}>
            OMDb movie finder
          </p>
          <span className={styles['app-layout__brand']}>
            Movie Search
          </span>
        </div>
        <nav className={styles['app-layout__nav']}>
          <NavLink
            className={({ isActive }) =>
              `${styles['app-layout__nav-link']} ${isActive ? styles['app-layout__nav-link--active'] : ''}`}
            end
            to={ROUTES.home}
          >
            Поиск
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              `${styles['app-layout__nav-link']} ${isActive ? styles['app-layout__nav-link--active'] : ''}`}
            to={ROUTES.favorites}
          >
            Избранное
          </NavLink>
        </nav>
      </header>

      <main className={styles['app-layout__content']}>
        <Outlet />
      </main>
    </div>
  )
}
