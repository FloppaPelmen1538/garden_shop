import { Link } from 'react-router-dom';
import { imageUrl } from '../../store/shopApi';
import { AddToCartButton } from '../AddToCartButton';
import { DiscountBadge } from '../DiscountBadge';
import { ProductPrice } from '../ProductPrice';
import styles from './ProductCard.module.css';

export function ProductCard({ product }) {
  return (
    <article className={styles.card}>
      <Link to={`/products/${product.id}`} className={styles.link}>
        <div className={styles.media}>
          <img src={imageUrl(product.image)} alt="" loading="lazy" />
          <DiscountBadge product={product} className={styles.badge} />
        </div>
        <div className={styles.details}>
          <h3 title={product.title}>{product.title}</h3>
          <ProductPrice product={product} />
        </div>
      </Link>
      <AddToCartButton product={product} className={styles.addButton} />
    </article>
  );
}
