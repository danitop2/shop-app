import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import CartItem from '../components/CartItem';

function CartPage() {
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();

  const [promoCode, setPromoCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('');

  // Считаем сумму без скидки
  const subtotal = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }, [cart]);

  // Считаем итоговую сумму со скидкой
  const total = useMemo(() => {
    return subtotal - (subtotal * appliedDiscount) / 100;
  }, [subtotal, appliedDiscount]);

  const handleApplyPromo = () => {
    const code = promoCode.trim().toUpperCase();
    setPromoError('');
    setPromoSuccess('');

    if (code === 'SALE10') {
      setAppliedDiscount(10);
      setPromoSuccess('Промокод SALE10 применен (скидка 10%)');
    } else if (code === 'SALE20') {
      setAppliedDiscount(20);
      setPromoSuccess('Промокод SALE20 применен (скидка 20%)');
    } else if (code === 'SALE50') {
      setAppliedDiscount(50);
      setPromoSuccess('Промокод SALE50 применен (скидка 50%)');
    } else {
      setAppliedDiscount(0);
      setPromoError('Неверный промокод');
    }
    setPromoCode('');
  };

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

      {/* Блок промокода */}
      <div style={{ padding: '15px', background: '#f8f9fa', borderRadius: '8px', marginBottom: '20px', display: 'flex', gap: '10px', alignItems: 'center' }}>
        <input 
          type="text" 
          placeholder="Введите промокод (SALE10 / SALE20 / SALE50)" 
          value={promoCode}
          onChange={(e) => setPromoCode(e.target.value)}
          style={{ flex: 1, padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
        />
        <button onClick={handleApplyPromo} style={{ padding: '8px 15px', cursor: 'pointer', background: '#333', color: 'white', border: 'none', borderRadius: '4px' }}>
          Изменить
        </button>
      </div>
      {promoError && <p style={{ color: 'red', fontSize: '14px', marginTop: '-10px', marginBottom: '20px' }}>{promoError}</p>}
      {promoSuccess && <p style={{ color: 'green', fontSize: '14px', marginTop: '-10px', marginBottom: '20px' }}>{promoSuccess}</p>}

      {/* Итоги */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: '20px', paddingTop: '20px', borderTop: '2px solid #ccc' }}>
        <div>
          <p style={{ margin: 0, fontSize: '16px' }}>Сумма без скидки: <span style={{ color: '#666' }}>{subtotal.toLocaleString('ru-RU')} $</span></p>
          {appliedDiscount > 0 && (
            <p style={{ margin: '5px 0 0', fontSize: '16px', color: 'green' }}>Скидка: {appliedDiscount}%</p>
          )}
          <h2 style={{ margin: '10px 0 0', fontSize: '24px' }}>Итого: <span style={{ color: 'var(--color-primary)' }}>{total.toLocaleString('ru-RU')} $</span></h2>
        </div>
        
        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={clearCart} style={{ cursor: 'pointer', padding: '10px 20px', background: '#f8f9fa', border: '1px solid #ccc', borderRadius: '4px' }}>Очистить</button>
          <button 
            onClick={() => navigate('/checkout')} 
            style={{ padding: '10px 20px', background: 'var(--color-primary)', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '16px' }}
          >
            Оформить заказ
          </button>
        </div>
      </div>
    </div>
  );
}

export default CartPage;