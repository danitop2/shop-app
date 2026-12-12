import { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { fetchProductById } from '../api/productsApi';
import { useCart } from '../context/CartContext';

function ProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { addToCart } = useCart();
  
  const [product, setProduct] = useState(location.state?.product || null);
  const [loading, setLoading] = useState(!location.state?.product);
  const [error, setError] = useState('');

  useEffect(() => {
    if (product) return;

    const controller = new AbortController();
    setLoading(true);
    
    fetchProductById(id, { signal: controller.signal })
      .then(data => {
        setProduct(data);
        setLoading(false);
      })
      .catch(err => {
        if (err.name === 'AbortError') return;
        setError('Товар не найден или ошибка сети');
        setLoading(false);
      });

    return () => controller.abort();
  }, [id, product]);

  if (loading) return <p>Загрузка...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;
  if (!product) return null;

  return (
    <div>
      <button onClick={() => navigate(-1)} style={{ marginBottom: '20px', cursor: 'pointer' }}>← Назад в каталог</button>
      
      <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap' }}>
        <img 
          src={product.thumbnail} 
          alt={product.title} 
          style={{ width: '400px', maxWidth: '100%', background: '#f1f3f5', borderRadius: '8px' }} 
          onError={(e) => { e.target.onerror = null; e.target.src = '/no-image.svg'; }} 
        />
        
        <div style={{ flex: 1 }}>
          <h1>{product.title}</h1>
          <p style={{ fontSize: '24px', color: 'var(--color-primary)', fontWeight: 'bold' }}>${product.price}</p>
          <p>{product.description}</p>
          <p><strong>Бренд:</strong> {product.brand || 'Не указан'}</p>
          <p><strong>Рейтинг:</strong> {product.rating} ⭐</p>
          
          <button 
            onClick={() => addToCart(product)}
            style={{ padding: '12px 24px', background: 'var(--color-primary)', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '16px', marginTop: '20px' }}
          >
            Добавить в корзину
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductPage;