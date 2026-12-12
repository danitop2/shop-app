import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import styles from './ProductCard.module.css';

function ProductCard({ product }) {
  const { addToCart } = useCart();

  // Обработчик ошибки загрузки картинки (как просят в задании)
  const handleImageError = (e) => {
    e.target.onerror = null; 
    e.target.src = '/no-image.svg'; // Путь к SVG-заглушке из папки public
  };

  return (
    <article className={styles.card}>
      <Link to={`/product/${product.id}`} state={{ product }}>
        <img 
          src={product.thumbnail} 
          alt={product.title} 
          className={styles.image} 
          onError={handleImageError} // <--- ВОТ ОНА, ПРОВЕРКА НА ОШИБКУ
        />
      </Link>
      <h3 className={styles.title}>{product.title}</h3>
      <p className={styles.price}>${product.price}</p>
      <button className={styles.button} onClick={() => addToCart(product)}>
        В корзину
      </button>
    </article>
  );
}

export default ProductCard;