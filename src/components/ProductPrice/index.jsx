import { effectivePrice, formatMoney, hasDiscount } from '../../utils/products';
import styles from './ProductPrice.module.css';

export function ProductPrice({ product, large = false, quantity = 1 }) {
  const discount = hasDiscount(product);
  return (
    <div className={large ? styles.large : styles.price}>
      <strong>{formatMoney(effectivePrice(product) * quantity)}</strong>
      {discount && (
        <del>
          <span className="visually-hidden">Original price </span>
          {formatMoney(product.price * quantity)}
        </del>
      )}
    </div>
  );
}
