import { discountPercent, hasDiscount } from '../../utils/products';
import styles from './DiscountBadge.module.css';

export function DiscountBadge({ product, className = '' }) {
  if (!hasDiscount(product)) return null;
  const percent = discountPercent(product);
  return (
    <span
      className={styles.badge + ' ' + className}
      aria-label={percent + '% off'}
    >
      {'-' + percent + '%'}
    </span>
  );
}
