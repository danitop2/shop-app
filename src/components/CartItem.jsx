import { useCart } from '../context/CartContext';

function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '15px', borderBottom: '1px solid #ccc', padding: '10px 0' }}>
      <img src={item.thumbnail} alt={item.title} style={{ width: '60px', height: '60px', objectFit: 'contain' }} onError={(e) => { e.target.onerror = null; e.target.src = '/no-image.svg'; }} />
      <div style={{ flex: 1 }}>
        <h4 style={{ margin: 0 }}>{item.title}</h4>
        <p style={{ margin: 0, color: '#666' }}>${item.price}</p>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <button onClick={() => updateQuantity(item.id, -1)}>-</button>
        <span>{item.quantity}</span>
        <button onClick={() => updateQuantity(item.id, 1)}>+</button>
      </div>
      <button onClick={() => removeFromCart(item.id)} style={{ color: 'red', background: 'none', border: 'none', cursor: 'pointer' }}>
        Удалить
      </button>
    </div>
  );
}

export default CartItem;