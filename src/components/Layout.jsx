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

      <aside className={styles.sidebar}>
        <h3>Фильтры</h3>
        <p>Здесь будут фильтры</p>
      </aside>

      <main className={styles.main}>
        <Outlet /> {/* Сюда будут рендериться страницы */}
      </main>

      <footer className={styles.footer}>
        © 2026 Интернет-магазин
      </footer>
    </div>
  );
}

export default Layout;