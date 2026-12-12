import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1 style={{ fontSize: '72px', margin: 0 }}>404</h1>
      <h2>Страница не найдена</h2>
      <p>Возможно, вы ввели неверный адрес или страница была удалена.</p>
      <Link to="/" style={{ display: 'inline-block', marginTop: '20px', color: 'var(--color-primary)', fontSize: '18px' }}>
        Вернуться в каталог
      </Link>
    </div>
  );
}

export default NotFoundPage;