import { Outlet, NavLink } from 'react-router-dom';
import styles from './Layout.module.css';

function Layout() {
  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <h1>Магазин</h1>
        <nav style={{ display: 'flex', gap: '15px' }}>
          <NavLink to="/" style={({ isActive }) => ({ color: isActive ? 'var(--color-primary)' : 'inherit' })}>
            Каталог
          </NavLink>
          <NavLink to="/cart" style={({ isActive }) => ({ color: isActive ? 'var(--color-primary)' : 'inherit' })}>
            Корзина
          </NavLink>
        </nav>
      </header>

      <main className={styles.main}>
        <Outlet />
      </main>

      <footer className={styles.footer}>
        © 2026 Интернет-магазин
      </footer>
    </div>
  );
}

export default Layout;