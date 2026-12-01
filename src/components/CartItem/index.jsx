import { Link } from 'react-router-dom';
import { imageUrl } from '../../store/shopApi';
import { ProductPrice } from '../ProductPrice';
import { QuantityStepper } from '../QuantityStepper';
import styles from './CartItem.module.css';

export function CartItem({ product, quantity, onQuantityChange, onRemove }) {
  const productLink = `/products/${product.id}`;
  return (
    <article className={styles.item}>
      <Link
        to={productLink}
        className={styles.image}
        aria-label={product.title}
      >
        <img src={imageUrl(product.image)} alt="" loading="lazy" />
      </Link>
      <div className={styles.content}>
        <div className={styles.heading}>
          <h2>
            <Link to={productLink}>{product.title}</Link>
          </h2>
          <button
            type="button"
            className={styles.remove}
            onClick={onRemove}
            aria-label={`Remove ${product.title}`}
          >
            ×
          </button>
        </div>
        <div className={styles.controls}>
          <QuantityStepper
            name={product.title}
            value={quantity}
            onChange={onQuantityChange}
          />
          <ProductPrice product={product} quantity={quantity} />
        </div>
      </div>
    </article>
  );
}
