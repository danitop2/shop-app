import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import styles from './ProductCard.module.css';

function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <article className={styles.card}>
      <Link to={`/product/${product.id}`}>
        <img src={product.thumbnail} alt={product.title} className={styles.image} />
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