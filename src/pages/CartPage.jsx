import { useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import CartItem from '../components/CartItem';

function CartPage() {
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();

  // Вычисляем итоговую сумму через useMemo (как в ТЗ)
  const total = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }, [cart]);

  if (cart.length === 0) {
    return (
      <div style={{ textAlign: 'center', marginTop: '50px' }}>
        <h2>Корзина пуста</h2>
        <Link to="/" style={{ color: 'var(--color-primary)' }}>Перейти в каталог</Link>
      </div>
    );
  }

  return (
    <div>
      <h1>Корзина</h1>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
        {cart.map(item => (
          <CartItem key={item.id} item={item} />
        ))}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '20px', paddingTop: '20px', borderTop: '2px solid #ccc' }}>
        <h3>Итого: <span style={{ color: 'var(--color-primary)' }}>{total.toLocaleString('ru-RU')} $</span></h3>
        <div>
          <button onClick={clearCart} style={{ marginRight: '10px', cursor: 'pointer' }}>Очистить</button>
          <button 
            onClick={() => navigate('/checkout')} 
            style={{ padding: '10px 20px', background: 'var(--color-primary)', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
          >
            Оформить заказ
          </button>
        </div>
      </div>
    </div>
  );
}

export default CartPage;